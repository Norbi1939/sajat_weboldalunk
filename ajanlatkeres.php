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
    preg_match('/^.{0,120}/us', $message, $intro);
    $preview = escapeHtml(preg_replace('/\s+/u', ' ', $intro[0])) . (strlen($intro[0]) < strlen($message) ? '…' : '');
    $message = nl2br(escapeHtml($message), false);
    $contacts = ['E-mail' => $email];
    if ($company !== '') {
        $contacts['Vállalkozás neve'] = $company;
    }
    $wrap = 'word-wrap:break-word;word-break:break-word;overflow-wrap:anywhere';
    $cells = '';
    foreach ($contacts as $label => $value) {
        $text = escapeHtml($value);
        if ($label === 'E-mail') {
            $text = '<a href="' . $reply . '" class="email" style="color:#293985;text-decoration:underline;word-break:break-all">' . $text . '</a>';
        }
        $cells .= '<tr><td class="rule" style="border-top:1px solid #e1e4ed;padding:15px 0;' . $wrap . '">'
            . '<div class="muted" style="font-size:13px;line-height:19px;color:#626a7d;padding-bottom:3px">' . $label . '</div>'
            . '<div style="font-size:16px;line-height:24px">' . $text . '</div></td></tr>';
    }

    $mail->Body = <<<HTML
<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Új ajánlatkérés</title>
<style>
@media only screen and (max-width:480px){
  .outer{padding:14px 10px!important}
  .inset{padding-left:20px!important;padding-right:20px!important}
  .reply{width:100%!important}
}
@media (prefers-color-scheme:dark){
  .canvas{background-color:#101323!important}
  .card{background-color:#1c2134!important;color:#f5f6ff!important}
  .muted{color:#c1c8dc!important}
  .rule{border-color:#404961!important}
  .email{color:#bdcbff!important}
  .tag{background-color:#502637!important;color:#ffdce2!important}
  .message{background-color:#262d43!important;color:#f5f6ff!important;border-color:#404961!important;border-left-color:#ff5969!important}
}
</style>
</head>
<body class="canvas" style="margin:0;padding:0;background-color:#f1f3f7;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;mso-hide:all">$service – $preview</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="canvas" bgcolor="#f1f3f7" style="width:100%;table-layout:fixed;background-color:#f1f3f7">
<tr><td class="outer" align="center" style="padding:32px 16px">
<!--[if mso]><table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" class="card" bgcolor="#ffffff" style="width:100%;max-width:600px;table-layout:fixed;border-radius:20px;background-color:#ffffff;color:#171c3b;font-family:Arial,Helvetica,sans-serif;text-align:left">
<tr><td class="inset" bgcolor="#17194e" style="background-color:#17194e;border-radius:20px 20px 0 0;border-bottom:4px solid #e1050d;padding:26px 34px;color:#ffffff">
  <div style="font-size:12px;line-height:18px;font-weight:bold;letter-spacing:2.5px">SANDIGITAL</div>
  <h1 style="margin:6px 0 0;font-size:28px;line-height:34px;font-weight:bold">Új ajánlatkérés</h1>
</td></tr>
<tr><td class="inset" style="padding:28px 34px 0;$wrap">
  <div style="font-size:24px;line-height:31px;font-weight:bold">$name</div>
  <div style="padding:10px 0 22px">
    <span class="tag" style="display:inline-block;background-color:#fdecee;color:#a71028;border-radius:12px;padding:7px 12px;font-size:14px;line-height:20px;font-weight:bold">$service</span>
  </div>
  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="width:100%;table-layout:fixed;font-family:Arial,Helvetica,sans-serif;color:inherit">
    $cells
  </table>
</td></tr>
<tr><td class="inset" style="padding:10px 34px 24px">
  <div class="message" style="background-color:#f7f8fc;border:1px solid #e1e4ed;border-left:4px solid #e1050d;border-radius:12px;padding:17px 18px;font-size:16px;line-height:26px;color:#252b49;$wrap">
    <div style="font-size:14px;line-height:20px;font-weight:bold;padding-bottom:8px">Üzenet</div>
    $message
  </div>
</td></tr>
<tr><td class="inset" style="padding:0 34px 28px">
  <table role="presentation" class="reply" width="240" border="0" cellpadding="0" cellspacing="0" style="width:240px;max-width:100%">
    <tr><td align="center" bgcolor="#d10818" style="background-color:#d10818;border-radius:12px;mso-padding-alt:15px 12px">
      <a href="$reply" style="display:block;padding:15px 12px;color:#ffffff;text-decoration:none;font:bold 16px/22px Arial,Helvetica,sans-serif">Válasz az ügyfélnek</a>
    </td></tr>
  </table>
</td></tr>
<tr><td class="inset muted rule" style="padding:18px 34px 22px;border-top:1px solid #e1e4ed;color:#626a7d;font-size:13px;line-height:21px">
  Beküldés ideje (Budapest) · <span style="white-space:nowrap">$time</span><br>
  A levél a sandigital.hu űrlapjáról érkezett.
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>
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
    'Webtárhely és üzemeltetés',
    'Domain- és DNS-ügyintézés',
    'Meglévő weboldal költöztetése',
    'Teljes körű webes szolgáltatás',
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
