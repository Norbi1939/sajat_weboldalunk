<?php
// Másold ajanlat-config.php néven a küldő mellé. A host mezőbe protokoll nélküli gépnév vagy IP-cím kerül.
// Helyi SMTP hitelesítés és TLS nélkül: host = '127.0.0.1' vagy 'localhost',
// a username és a password értéke egyaránt '' legyen. A portot ekkor is add meg.
// Hitelesített SMTP: töltsd ki a username és a password mezőt is, helyi szervernél is használható.
// A 465-ös porton implicit TLS, más porton STARTTLS kötelező, tanúsítvány-ellenőrzéssel.
// Egyetlen üres belépési adat vagy megmaradt [kitöltendő] érték hibát okoz.
return [
    'to' => 'info@sandigital.hu',
    'from' => 'info@sandigital.hu',
    'host' => '[kitöltendő]',
    'port' => '[kitöltendő]',
    'username' => '[kitöltendő]',
    'password' => '[kitöltendő]',
];
