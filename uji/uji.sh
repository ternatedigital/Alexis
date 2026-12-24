#!/usr/bin/env bash
# Memasang APK di emulator, mencoba fungsi launcher, lalu menyimpan tangkapan layar dan log.
# Bagian 1 memakai mode tanpa animasi karena emulator tidak punya GPU; bagian 2 mencoba animasi sebentar.
set -u
mkdir -p hasil
a() { timeout 60 adb "$@"; }
foto() { a exec-out screencap -p > "hasil/$1.png"; }
buka() { a shell am start -n id.alexis.launcher/.HomeActivity; }
a install -r keluar/Alexis-Launcher.apk || exit 1
a shell cmd package set-home-activity id.alexis.launcher/.HomeActivity
a logcat -c
buka; sleep 40; foto 1-utama
# titik pada desain 1080x2388 diubah ke ukuran layar sebenarnya
read -r LB TG < <(python3 -c "import struct;d=open('hasil/1-utama.png','rb').read(24);print(*struct.unpack('>II',d[16:24]))")
echo "layar $LB x $TG"
titik() { python3 -c "s=min($LB/1080,$TG/2388);print(int($LB/2+($1-540)*s),int($2*s))"; }
a shell input swipe $(titik 540 2050) $(titik 540 900) 250; sleep 6; foto 2-laci
a shell input keyevent BACK; sleep 3
a shell input tap $(titik 930 1920); sleep 6; foto 3-buka-aplikasi
a shell dumpsys activity activities | grep -i -m3 resumed > hasil/aktivitas.txt
a shell input keyevent HOME; sleep 5
a shell input tap $(titik 540 110); sleep 4; foto 4-kembali-datar
a shell input tap $(titik 660 110); sleep 3; foto 5-atur
a shell am start -a android.service.wallpaper.CHANGE_LIVE_WALLPAPER --ecn android.service.wallpaper.extra.LIVE_WALLPAPER_COMPONENT id.alexis.launcher/.KunciWallpaper
sleep 10; foto 6-kunci
log() { a logcat -d | grep -E "AlexisJS|Alexis |AndroidRuntime|FATAL" | grep -v "VM exiting" | tail -80 > "hasil/$1.txt"; cat "hasil/$1.txt"; }
log log; cat hasil/aktivitas.txt
gagal=0
grep -q "Process: id.alexis.launcher" hasil/log.txt && { echo "launcher berhenti mendadak"; gagal=1; }
grep -q "com.android.settings" hasil/aktivitas.txt || { echo "aplikasi tidak terbuka"; gagal=1; }
grep -q "ALEXIS siap" hasil/log.txt || { echo "tampilan tidak siap"; gagal=1; }
# bagian 2: animasi menyala; hanya dicatat
for k in window_animation_scale transition_animation_scale animator_duration_scale; do a shell settings put global $k 1; done
a shell am force-stop id.alexis.launcher; a logcat -c; buka; sleep 60; foto 7-animasi-a; sleep 5; foto 8-animasi-b; log log-animasi
exit $gagal
