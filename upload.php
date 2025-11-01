<?php
header("Content-Type: application/json");

$targetDir = "images/";

if (!file_exists($targetDir)) {
    mkdir($targetDir, 0777, true);
}

$files = $_FILES['photos'];
$count = count($files['name']);
$uploaded = 0;

$existing = glob($targetDir . "kely*.*");
$startIndex = count($existing);

for ($i = 0; $i < $count; $i++) {
    $tmpName = $files["tmp_name"][$i];
    $ext = strtolower(pathinfo($files["name"][$i], PATHINFO_EXTENSION));
    $newName = "kely" . ($startIndex + $i) . "." . $ext;
    $targetFile = $targetDir . $newName;

    if (move_uploaded_file($tmpName, $targetFile)) {
        $uploaded++;
    }
}

if ($uploaded > 0) {
    echo json_encode(["success" => true, "message" => "✅ $uploaded image(s) importée(s) avec succès !"]);
} else {
    echo json_encode(["success" => false, "message" => "❌ Erreur lors du téléversement."]);
}
