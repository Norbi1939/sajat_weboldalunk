<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, string $message = ''): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function field(string $key, int $min, int $max, string $error): string
{
    $raw = $_POST[$key] ?? '';
    $controls = $key === 'message' ? '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/' : '/[\p{Cc}\p{Zl}\p{Zp}]/u';
    if (!is_string($raw) || strlen($raw) > 4 * $max || preg_match($controls, $raw) !== 0) {
        respond(422, $error);
    }
    $value = preg_replace('/^\s+|\s+$/u', '', str_replace(["\r\n", "\r"], "\n", $raw));
    if ($value === null || !preg_match('/\A.{'.$min.','.$max.'}\z/us', $value)) {
        respond(422, $error);
    }
    return $value;
}

// Egy zárolt, webgyökéren kívüli fájl. A lejárt bejegyzéseket minden küldéskor töröljük.
function reserveAttempt(string $ip): bool
{
    $file = sys_get_temp_dir() . '/sandigital-' . hash('sha256', __DIR__) . '.json';
    $handle = fopen($file, 'c+');
    if (!$handle || !flock($handle, LOCK_EX)) {
        throw new RuntimeException('Rate limit unavailable');
    }
    try {
        $now = time();
        $key = hash('sha256', $ip);
        $raw = stream_get_contents($handle);
        $attempts = $raw === '' ? [] : json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
        $attempts = array_values(array_filter($attempts, static function ($item) use ($now) {
            return $item[0] > $now - 600;
        }));
        $count = 0;
        foreach ($attempts as $item) {
            if ($item[1] === $key && ++$count >= 5) {
                return false;
            }
        }
        $attempts[] = [$now, $key];
        $json = json_encode($attempts, JSON_THROW_ON_ERROR);
        if (!rewind($handle) || !ftruncate($handle, 0) || fwrite($handle, $json) !== strlen($json) || !fflush($handle)) {
            throw new RuntimeException('Rate limit write failed');
        }
        return true;
    } finally {
        fclose($handle);
    }
}

function escapeHtml(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function composeQuote(PHPMailer $mail, string $name, string $email, string $company, string $service, string $message): void
{
    $time = (new DateTimeImmutable('now', new DateTimeZone('Europe/Budapest')))->format('Y. m. d. H:i:s T');
    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';
    $mail->isHTML(true);
    $mail->addReplyTo($email);
    $mail->Subject = "Új ajánlatkérés: $name – $service";
    $mail->AltBody = "Új ajánlatkérés\n\nNév: $name\nIgényelt szolgáltatás: $service\nE-mail: $email\n"
        . ($company !== '' ? "Vállalkozás neve: $company\n" : '')
        . "\nÜzenet:\n$message\n\nVálasz az ügyfélnek: $email\n\nBeküldés ideje (Budapest): $time";

    $reply = 'mailto:' . str_replace('%40', '@', rawurlencode($email));
    $name = escapeHtml($name);
    $service = escapeHtml($service);
    $message = nl2br(escapeHtml($message), false);
    $contacts = ['E-mail' => $email];
    if ($company !== '') {
        $contacts['Vállalkozás neve'] = $company;
    }
    $cells = '';
    foreach ($contacts as $label => $value) {
        $cells .= '<td class="contact" valign="top" style="padding:12px 8px;word-break:break-word">'
            . '<div style="font-size:13px;color:#526180">' . $label . '</div>' . escapeHtml($value) . '</td>';
    }

    $mail->Body = <<<HTML
<!doctype html>
<html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Új ajánlatkérés</title>
<style>@media(max-width:480px){.contact{display:block!important;width:auto!important}.content{padding:16px!important}}</style>
</head>
<body style="margin:0;background:#eef2fa;color:#17254a;font:16px/1.55 Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:auto;background:#fff;table-layout:fixed">
<tr><td style="background:#122454;color:#fff;padding:22px 24px;font-size:22px;font-weight:bold">Új ajánlatkérés</td></tr>
<tr><td class="content" style="padding:26px;overflow-wrap:anywhere;word-wrap:break-word">
<div style="font-size:24px;font-weight:bold">$name</div>
<div style="font-size:18px;font-weight:bold;color:#304c91">$service</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:20px 0;background:#f2f5fc;table-layout:fixed"><tr>$cells</tr></table>
<div style="border:1px solid #d5deef;border-radius:10px;padding:16px"><strong>Üzenet</strong><br>$message</div>
<p style="margin:24px 0"><a href="$reply" style="display:inline-block;background:#c51932;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">Válasz az ügyfélnek</a></p>
<div style="border-top:1px solid #d5deef;padding-top:14px;color:#526180;font-size:13px">Beküldés ideje (Budapest) · $time</div>
</td></tr></table></body></html>
HTML;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Az ajánlatkérő űrlapot használd.');
}
if (($_POST['website'] ?? null) !== '' || $_FILES || ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) {
    respond(400, 'A beküldött űrlap nem fogadható el. Ellenőrizd a mezőket.');
}

$name = field('name', 2, 100, 'A név 2–100 karakter lehet.');
$email = field('email', 3, 254, 'Adj meg érvényes e-mail-címet.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, 'Adj meg érvényes e-mail-címet.');
}
$company = field('company', 0, 150, 'A vállalkozás neve legfeljebb 150 karakter lehet.');
$message = field('message', 10, 5000, 'Az üzenet 10–5000 karakter lehet.');
$service = field('service', 1, 80, 'Válassz szolgáltatást a listából.');
if (!in_array($service, [
    'Egyedi bemutatkozó weboldal',
    'Landing oldal (egyoldalas)',
    'Meglévő honlap megújítása',
    'Weboldal-kiegészítő funkciók',
    'Segítsetek dönteni',
], true)) {
    respond(422, 'Válassz szolgáltatást a listából.');
}

// A PHP figyelmeztetései se kerüljenek a JSON-válaszba.
set_error_handler(static function ($level, $message, $file, $line) {
    if (error_reporting() & $level) {
        throw new ErrorException($message, 0, $level, $file, $line);
    }
    return true;
});
try {
    $config = require __DIR__ . '/ajanlat-config.php';
    $localRelay = in_array($config['host'], ['127.0.0.1', 'localhost'], true)
        && $config['username'] === '' && $config['password'] === '';
    foreach (['host', 'port', 'username', 'password', 'from', 'to'] as $key) {
        if ($localRelay && ($key === 'username' || $key === 'password')) {
            continue;
        }
        $value = trim((string) $config[$key]);
        if ($value === '' || $value === '[kitöltendő]') {
            throw new RuntimeException('Missing configuration');
        }
    }
    $port = filter_var($config['port'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    if (!$port || !filter_var($config['host'], FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)) {
        throw new RuntimeException('Invalid SMTP configuration');
    }
    if (!reserveAttempt($_SERVER['REMOTE_ADDR'])) {
        respond(429, 'Túl sok küldési kísérlet. Kérjük, próbáld újra 10 perc múlva.');
    }

    require_once __DIR__ . '/vendor/phpmailer/phpmailer/src/Exception.php';
    require_once __DIR__ . '/vendor/phpmailer/phpmailer/src/PHPMailer.php';
    require_once __DIR__ . '/vendor/phpmailer/phpmailer/src/SMTP.php';
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['host'];
    $mail->Port = $port;
    if ($localRelay) {
        $mail->SMTPAuth = false;
        $mail->SMTPSecure = '';
        $mail->SMTPAutoTLS = false;
    } else {
        $mail->SMTPAuth = true;
        $mail->Username = $config['username'];
        $mail->Password = $config['password'];
        $mail->SMTPSecure = $port === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    }
    $mail->Timeout = 12;
    $mail->setFrom($config['from']);
    $mail->addAddress($config['to']);
    composeQuote($mail, $name, $email, $company, $service, $message);
    if (!$mail->send()) {
        throw new RuntimeException('SMTP submission failed');
    }
    respond(200);
} catch (Throwable $exception) {
    respond(503, 'A küldés most nem sikerült. Próbáld újra később, vagy írj az info@sandigital.hu címre.');
}
