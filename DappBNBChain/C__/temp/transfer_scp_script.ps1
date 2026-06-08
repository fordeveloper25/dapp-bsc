#!PowerShell
# Script per copiare la cartella /dapp_bsc dal server al PC locale usando scp

# Configurazioni
$serverUser = "tu_usuario"  # Remplaza con tu usuario del server
$serverIP = "ip_del_server"  # Remplaza con la IP o dominio del server
$sourcePath = "/dapp_bsc"     # Ruta del server
$localDestination = "C:\dapp_bsc"  # Ruta local

# Comando scp
$command = "scp -r $serverUser@$serverIP:$sourcePath $localDestination"

# Ejecutar el comando
try {
    Write-Host "Iniciando transferencia...";
    & $command;
    Write-Host "Transferencia completada con éxito.";
} catch {
    Write-Host "Error durante la transferencia: $_";
}