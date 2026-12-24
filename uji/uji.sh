#!/usr/bin/env bash
# Memasang APK di emulator, membuka launcher, dan menyimpan tangkapan layar serta log.
set -u
mkdir -p hasil
foto() { adb exec-out screencap -p > "hasil/$1.png"; }
adb shell wm size 1080x2388; adb shell wm density 440
adb install -r keluar/Alexis-Launcher.apk || exit 1
adb shell cmd package set-home-activity id.alexis.launcher/.HomeActivity
adb logcat -c
adb shell am start -W -n id.alexis.launcher/.HomeActivity
sleep 45; foto 1-utama
adb shell input swipe 540 1750 540 700 250; sleep 8; foto 2-laci
adb shell input keyevent BACK; sleep 5
adb shell input tap 930 1920; sleep 8; foto 3-buka-aplikasi
adb shell dumpsys activity activities | grep -m3 -i resumed > hasil/aktivitas.txt
adb shell input keyevent HOME; sleep 8; foto 4-kembali
adb shell am start -a android.service.wallpaper.CHANGE_LIVE_WALLPAPER --ecn android.service.wallpaper.extra.LIVE_WALLPAPER_COMPONENT id.alexis.launcher/.KunciWallpaper
sleep 15; foto 5-kunci
adb logcat -d | grep -E "AlexisJS|Alexis |AndroidRuntime|FATAL" | tail -80 > hasil/log.txt
cat hasil/log.txt hasil/aktivitas.txt
if grep -q "FATAL EXCEPTION" hasil/log.txt && grep -q "id.alexis.launcher" hasil/log.txt; then exit 1; fi
grep -q "ALEXIS siap" hasil/log.txt
