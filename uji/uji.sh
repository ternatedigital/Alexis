#!/usr/bin/env bash
# Memasang APK di emulator, membuka launcher, dan menyimpan tangkapan layar serta log.
set -u
mkdir -p hasil
foto() { adb exec-out screencap -p > "hasil/$1.png"; }
adb shell wm density 440
adb install -r keluar/Alexis-Launcher.apk || exit 1
adb shell cmd package set-home-activity id.alexis.launcher/.HomeActivity
adb shell settings put global window_animation_scale 1; adb shell settings put global animator_duration_scale 1; adb shell settings put global transition_animation_scale 1
adb logcat -c
adb shell am start -W -n id.alexis.launcher/.HomeActivity
sleep 60; foto 1-utama
# titik pada desain 1080x2388 diubah ke ukuran layar sebenarnya
read -r LB TG < <(python3 -c "import struct;d=open('hasil/1-utama.png','rb').read(24);print(*struct.unpack('>II',d[16:24]))")
echo "layar $LB x $TG"
titik() { python3 -c "s=min($LB/1080,$TG/2388);print(int($LB/2+($1-540)*s),int($2*s))"; }
adb shell input swipe $(titik 540 2050) $(titik 540 900) 250; sleep 8; foto 2-laci
adb shell input keyevent BACK; sleep 5
adb shell input tap $(titik 930 1920); sleep 8; foto 3-buka-aplikasi
adb shell dumpsys activity activities | grep -m3 -i resumed > hasil/aktivitas.txt; adb shell wm size >> hasil/aktivitas.txt
adb shell input keyevent HOME; sleep 8; foto 4-kembali
adb shell input tap $(titik 540 110); sleep 4; foto 4b-datar
adb shell am start -a android.service.wallpaper.CHANGE_LIVE_WALLPAPER --ecn android.service.wallpaper.extra.LIVE_WALLPAPER_COMPONENT id.alexis.launcher/.KunciWallpaper
sleep 15; foto 5-kunci
adb logcat -d | grep -E "AlexisJS|Alexis |AndroidRuntime|FATAL" | grep -v "VM exiting" | tail -80 > hasil/log.txt
cat hasil/log.txt hasil/aktivitas.txt
if grep -q "FATAL EXCEPTION" hasil/log.txt && grep -q "id.alexis.launcher" hasil/log.txt; then exit 1; fi
grep -q "com.android.settings" hasil/aktivitas.txt || { echo "aplikasi tidak terbuka"; exit 1; }
grep -q "ALEXIS siap" hasil/log.txt
