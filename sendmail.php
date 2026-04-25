<?php
function loadEnv($filePath)
{
    if (!file_exists($filePath)) {
        return;
    }

    $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }

        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);

            if (!array_key_exists($key, $_ENV)) {
                putenv("$key=$value");
                $_ENV[$key] = $value;
            }
        }
    }
}

loadEnv(__DIR__ . '/.env');

$botToken = getenv('TELEGRAM_BOT_TOKEN') ?: $_ENV['TELEGRAM_BOT_TOKEN'] ?? '';
$chatId = getenv('TELEGRAM_CHAT_ID') ?: $_ENV['TELEGRAM_CHAT_ID'] ?? '';

if (empty($botToken) || empty($chatId)) {
    http_response_code(500);
    echo json_encode([
        'status' => 'Error',
        'message' => 'Telegram credentials not configured.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

header('Content-Type: application/json; charset=UTF-8');

function sendToTelegram($botToken, $chatId, $message)
{
    $url = "https://api.telegram.org/bot$botToken/sendMessage";

    $data = [
        'chat_id' => $chatId,
        'text' => $message,
        'parse_mode' => 'HTML'
    ];

    $options = [
        'http' => [
            'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
            'method'  => 'POST',
            'content' => http_build_query($data),

        ],
    ];

    $context  = stream_context_create($options);
    $result = file_get_contents($url, false, $context);

    if ($result === FALSE) {
        error_log('Ошибка отправки сообщения в Telegram.');
        return false;
    }

    return $result;
}

// Отправка фото в Telegram через Bot API
function sendPhotoToTelegram($botToken, $chatId, $filePath, $fileName = 'photo.jpg', $caption = '')
{
    if (!is_file($filePath)) {
        return false;
    }

    if (!function_exists('curl_init')) {
        error_log('cURL недоступен, отправка фото в Telegram невозможна.');
        return false;
    }

    $url = "https://api.telegram.org/bot$botToken/sendPhoto";
    $mimeType = function_exists('mime_content_type') ? mime_content_type($filePath) : 'application/octet-stream';

    $data = [
        'chat_id' => $chatId,
        'photo' => new CURLFile($filePath, $mimeType ?: 'application/octet-stream', $fileName),
    ];

    if ($caption !== '') {
        $data['caption'] = $caption;
    }

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);

    $result = curl_exec($ch);

    if ($result === false) {
        error_log('Ошибка отправки фото в Telegram: ' . curl_error($ch));
        curl_close($ch);
        return false;
    }

    curl_close($ch);

    $decoded = json_decode($result, true);
    return is_array($decoded) && !empty($decoded['ok']);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'Error',
        'message' => 'Используйте метод POST для отправки данных.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Сначала пробуем получить данные формы (multipart/form-data, application/x-www-form-urlencoded)
$postData = $_POST;

// Если форма пустая, пробуем JSON
if (empty($postData)) {
    $input = file_get_contents('php://input');
    $decoded = json_decode($input, true);
    if (is_array($decoded)) {
        $postData = $decoded;
    }
}

$uploadedPhotos = [];
if (!empty($_FILES['photos'])) {
    $tmpNames = $_FILES['photos']['tmp_name'] ?? [];
    $errors = $_FILES['photos']['error'] ?? [];
    $names = $_FILES['photos']['name'] ?? [];

    if (is_array($tmpNames)) {
        foreach ($tmpNames as $index => $tmpName) {
            $uploadError = $errors[$index] ?? UPLOAD_ERR_NO_FILE;
            if ($uploadError === UPLOAD_ERR_OK && is_uploaded_file($tmpName)) {
                $uploadedPhotos[] = [
                    'tmp_name' => $tmpName,
                    'name' => (string)($names[$index] ?? ('photo_' . $index . '.jpg')),
                ];
            }
        }
    } elseif (($errors === UPLOAD_ERR_OK) && is_uploaded_file((string)$tmpNames)) {
        $uploadedPhotos[] = [
            'tmp_name' => (string)$tmpNames,
            'name' => (string)($names ?: 'photo.jpg'),
        ];
    }
}

if (empty($postData)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'Error',
        'message' => 'Данные POST-запроса отсутствуют или неверный формат.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Преобразуем данные в читаемый формат
$message = "";

foreach ($postData as $key => $value) {
    if (is_array($value)) {
        $value = implode(', ', $value);
    }
    $formattedKey = mb_convert_case(str_replace('_', ' ', $key), MB_CASE_TITLE, 'UTF-8');
    $safeValue = htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $message .= "<b>$formattedKey:</b> <i>$safeValue</i>\n\n";
}

if (!empty($uploadedPhotos)) {
    $photosCount = count($uploadedPhotos);
    $message .= "<b>Photos:</b> <i>$photosCount file(s) attached in request</i>\n\n";
}

$telegramResult = sendToTelegram($botToken, $chatId, $message);

if ($telegramResult === false) {
    http_response_code(500);
    echo json_encode([
        'status' => 'Error',
        'message' => 'Ошибка отправки в Telegram.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$photosSendFailed = 0;
foreach ($uploadedPhotos as $index => $photo) {
    $caption = $index === 0 ? 'Photos from request' : '';
    $sent = sendPhotoToTelegram($botToken, $chatId, $photo['tmp_name'], $photo['name'], $caption);
    if (!$sent) {
        $photosSendFailed++;
    }
}

if ($photosSendFailed > 0) {
    http_response_code(500);
    echo json_encode([
        'status' => 'Error',
        'message' => 'Текст отправлен, но часть фото не удалось отправить в Telegram.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode([
    'status' => 'Success',
    'message' => 'Сообщение отправлено в Telegram!'
], JSON_UNESCAPED_UNICODE);
