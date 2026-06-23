#!/bin/bash

# Script de automatización para build e instalación de Android
# Nota: Asegúrate de tener tu keystore configurado en build.gradle

echo "========================================================="
echo "   SISTEMA DE DESPLIEGUE AUTOMATIZADO - ANDROID         "
echo "========================================================="

# 1. Preparación del dispositivo
echo "[1/4] Por favor, conecte su teléfono mediante USB."
echo "      Asegúrese de que el Modo Debug (Depuración USB) esté activo."
read -p "      Presione [Enter] cuando el teléfono esté listo..."

# 2. Generación del APK
echo "[2/4] Generando APK de release (esto puede tardar unos segundos)..."
cd android
./gradlew assembleRelease
cd ..

# Verificar si el archivo se creó correctamente
APK_PATH="android/app/build/outputs/apk/release/app-release.apk"

if [ -f "$APK_PATH" ]; then
    echo "      ¡Éxito! APK generado correctamente."
else
    echo "      ERROR: No se pudo generar el APK. Revisa tu configuración de Gradle."
    exit 1
fi

# 3. Instalación
read -p "[3/4] APK generado. Presione [Enter] para instalar en el dispositivo..."
adb install -r $APK_PATH

# 4. Finalización
if [ $? -eq 0 ]; then
    echo "[4/4] ¡Instalación completada con éxito!"
else
    echo "[4/4] Ocurrió un error al instalar. ¿Está el dispositivo realmente conectado?"
fi

read -p "Presione cualquier tecla para salir..."