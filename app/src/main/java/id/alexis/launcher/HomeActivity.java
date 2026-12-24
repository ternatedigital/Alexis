package id.alexis.launcher;

import android.app.Activity;
import android.app.WallpaperManager;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.text.Collator;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** Layar utama. Tampilan digambar oleh berkas lokal di assets/www; tidak ada akses internet. */
public class HomeActivity extends Activity {
    static final String SIMPANAN = "alexis";
    private static final String ASAL = "https://alexis.local/";
    private WebView web;

    private final BroadcastReceiver paket = new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent i) {
            js("window.muatUlang&&muatUlang()");
        }
    };

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(2, 4, 3));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Jembatan(), "Alexis");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.i("AlexisJS", m.messageLevel() + " " + m.message() + " @" + m.lineNumber());
                return true;
            }
        });
        web.setWebViewClient(new Klien());
        setContentView(web);
        layarPenuh();
        IntentFilter f = new IntentFilter(Intent.ACTION_PACKAGE_ADDED);
        f.addAction(Intent.ACTION_PACKAGE_REMOVED);
        f.addAction(Intent.ACTION_PACKAGE_CHANGED);
        f.addDataScheme("package");
        registerReceiver(paket, f);
        web.loadUrl(ASAL + "index.html");
    }

    private void layarPenuh() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    private void js(String kode) {
        if (web != null) web.post(() -> {
            if (web != null) web.evaluateJavascript(kode, null);
        });
    }

    @Override
    public void onWindowFocusChanged(boolean fokus) {
        super.onWindowFocusChanged(fokus);
        if (fokus) layarPenuh();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        js("window.pulang&&pulang()");
    }

    @Override
    public void onBackPressed() {
        js("window.pulang&&pulang()");
    }

    @Override
    protected void onDestroy() {
        unregisterReceiver(paket);
        web.destroy();
        web = null;
        super.onDestroy();
    }

    private void buka(Intent i, String gagal) {
        try {
            startActivity(i);
        } catch (ActivityNotFoundException | SecurityException e) {
            Toast.makeText(this, gagal, Toast.LENGTH_LONG).show();
        }
    }

    private class Klien extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return true; // tidak pernah meninggalkan berkas lokal
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            String jalur = u.getPath() == null ? "" : u.getPath();
            try {
                if ("alexis.local".equals(u.getHost())) {
                    if (jalur.startsWith("/ikon/")) return ikon(jalur.substring(6));
                    if (!jalur.contains("..")) {
                        return new WebResourceResponse(jenis(jalur), jalur.matches(".*\\.(html|js|css)") ? "utf-8" : null,
                                getAssets().open("www" + jalur));
                    }
                }
            } catch (IOException | PackageManager.NameNotFoundException e) {
                Log.w("Alexis", "tidak ada: " + jalur);
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Tidak ada",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        private String jenis(String j) {
            if (j.endsWith(".html")) return "text/html";
            if (j.endsWith(".js")) return "text/javascript";
            if (j.endsWith(".css")) return "text/css";
            if (j.endsWith(".jpg")) return "image/jpeg";
            if (j.endsWith(".ttf")) return "font/ttf";
            return "application/octet-stream";
        }

        private WebResourceResponse ikon(String nama) throws PackageManager.NameNotFoundException {
            ComponentName c = ComponentName.unflattenFromString(nama);
            if (c == null) throw new PackageManager.NameNotFoundException(nama);
            Drawable d = getPackageManager().getActivityIcon(c);
            Bitmap g = Bitmap.createBitmap(144, 144, Bitmap.Config.ARGB_8888);
            d.setBounds(0, 0, 144, 144);
            d.draw(new Canvas(g));
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            g.compress(Bitmap.CompressFormat.PNG, 100, o);
            g.recycle();
            return new WebResourceResponse("image/png", null, new ByteArrayInputStream(o.toByteArray()));
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            recreate(); // mesin tampilan mati karena memori: muat ulang layar utama
            return true;
        }
    }

    /** Fungsi yang dapat dipanggil dari halaman lokal. */
    private class Jembatan {
        @JavascriptInterface
        public String daftar() throws JSONException {
            PackageManager pm = getPackageManager();
            List<ResolveInfo> semua = pm.queryIntentActivities(
                    new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0);
            List<String[]> l = new ArrayList<>();
            for (ResolveInfo r : semua) {
                if (getPackageName().equals(r.activityInfo.packageName)) continue;
                l.add(new String[]{String.valueOf(r.loadLabel(pm)),
                        new ComponentName(r.activityInfo.packageName, r.activityInfo.name).flattenToString()});
            }
            Collator urut = Collator.getInstance();
            l.sort((a, b) -> urut.compare(a[0], b[0]));
            JSONArray h = new JSONArray();
            for (String[] a : l) h.put(new JSONObject().put("n", a[0]).put("k", a[1]));
            return h.toString();
        }

        /** Aplikasi bawaan untuk telepon, pesan, peramban, kamera, galeri, dan setelan. */
        @JavascriptInterface
        public String bawaan() throws JSONException {
            JSONObject o = new JSONObject();
            taruh(o, "phone", new Intent(Intent.ACTION_DIAL));
            taruh(o, "messages", new Intent(Intent.ACTION_SENDTO, Uri.parse("smsto:")));
            taruh(o, "chrome", new Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com")));
            taruh(o, "camera", new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA));
            taruh(o, "gallery", new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_APP_GALLERY));
            taruh(o, "settings", new Intent(Settings.ACTION_SETTINGS));
            return o.toString();
        }

        private void taruh(JSONObject o, String nama, Intent i) throws JSONException {
            ResolveInfo r = getPackageManager().resolveActivity(i, PackageManager.MATCH_DEFAULT_ONLY);
            if (r != null && !"android".equals(r.activityInfo.packageName)) {
                o.put(nama, r.activityInfo.packageName);
            }
        }

        @JavascriptInterface
        public void buka(String k) {
            ComponentName c = ComponentName.unflattenFromString(k);
            if (c == null) return;
            runOnUiThread(() -> HomeActivity.this.buka(new Intent(Intent.ACTION_MAIN)
                    .addCategory(Intent.CATEGORY_LAUNCHER).setComponent(c)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED),
                    "Aplikasi tidak dapat dibuka"));
        }

        @JavascriptInterface
        public void info(String k) {
            paketIntent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, k);
        }

        @JavascriptInterface
        public void copot(String k) {
            paketIntent(Intent.ACTION_DELETE, k); // Android tetap meminta persetujuan
        }

        private void paketIntent(String aksi, String k) {
            ComponentName c = ComponentName.unflattenFromString(k);
            if (c == null) return;
            runOnUiThread(() -> HomeActivity.this.buka(new Intent(aksi,
                    Uri.fromParts("package", c.getPackageName(), null)), "Tidak dapat dibuka"));
        }

        @JavascriptInterface
        public String ambil(String nama) {
            return getSharedPreferences(SIMPANAN, MODE_PRIVATE).getString(nama, "");
        }

        @JavascriptInterface
        public void simpan(String nama, String isi) {
            getSharedPreferences(SIMPANAN, MODE_PRIVATE).edit().putString(nama, isi).apply();
        }

        @JavascriptInterface
        public void pasangKunci() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER)
                            .putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                                    new ComponentName(HomeActivity.this, KunciWallpaper.class)));
                } catch (ActivityNotFoundException | SecurityException e) {
                    HomeActivity.this.buka(new Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER),
                            "HP ini tidak menyediakan pemilih wallpaper hidup");
                }
            });
        }

        @JavascriptInterface
        public void jadikanUtama() {
            runOnUiThread(() -> HomeActivity.this.buka(new Intent(Settings.ACTION_HOME_SETTINGS),
                    "Buka Setelan, lalu cari Aplikasi layar utama"));
        }
    }
}
