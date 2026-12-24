package id.alexis.launcher;

import android.content.res.AssetFileDescriptor;
import android.media.MediaPlayer;
import android.service.wallpaper.WallpaperService;
import android.util.Log;
import android.view.SurfaceHolder;

/** Wallpaper hidup untuk layar kunci: memutar video perburuan laba-laba. */
public class KunciWallpaper extends WallpaperService {
    @Override
    public Engine onCreateEngine() {
        return new Mesin();
    }

    private class Mesin extends Engine {
        private MediaPlayer pemutar;
        private boolean siap;
        private String peta = "";

        private String petaDipilih() {
            return getSharedPreferences(HomeActivity.SIMPANAN, MODE_PRIVATE).getString("peta", "0");
        }

        private void mulai(SurfaceHolder h) {
            henti();
            peta = petaDipilih();
            final MediaPlayer m = new MediaPlayer();
            pemutar = m;
            try (AssetFileDescriptor f = getResources().openRawResourceFd(
                    "1".equals(peta) ? R.raw.kunci_datar : R.raw.kunci_bola)) {
                m.setDataSource(f.getFileDescriptor(), f.getStartOffset(), f.getLength());
                m.setSurface(h.getSurface());
                m.setLooping(true);
                m.setVolume(0f, 0f);
                m.setOnPreparedListener(p -> {
                    if (p != pemutar) return;
                    siap = true;
                    p.setVideoScalingMode(MediaPlayer.VIDEO_SCALING_MODE_SCALE_TO_FIT_WITH_CROPPING);
                    p.start();
                    if (!isVisible()) p.pause();
                });
                m.setOnErrorListener((p, a, b) -> {
                    Log.w("Alexis", "video gagal " + a + "/" + b);
                    siap = false;
                    return true;
                });
                m.prepareAsync();
            } catch (Exception e) {
                Log.w("Alexis", "video tidak dapat dibuka", e);
                henti();
            }
        }

        private void henti() {
            siap = false;
            if (pemutar != null) {
                pemutar.release();
                pemutar = null;
            }
        }

        @Override
        public void onSurfaceCreated(SurfaceHolder h) {
            super.onSurfaceCreated(h);
            mulai(h);
        }

        @Override
        public void onVisibilityChanged(boolean terlihat) {
            if (terlihat && (pemutar == null || !peta.equals(petaDipilih()))) {
                if (getSurfaceHolder().getSurface().isValid()) mulai(getSurfaceHolder());
            } else if (siap && pemutar != null) {
                if (terlihat) pemutar.start();
                else pemutar.pause();
            }
        }

        @Override
        public void onSurfaceDestroyed(SurfaceHolder h) {
            henti();
            super.onSurfaceDestroyed(h);
        }

        @Override
        public void onDestroy() {
            henti();
            super.onDestroy();
        }
    }
}
