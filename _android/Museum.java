package io.github.oleksandrvet.vetmuseum;
import android.app.Activity;
import android.content.Intent;
import android.content.ActivityNotFoundException;
import android.net.Uri;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;

public final class Museum extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private WebView web;
    private ImageView splash;
    private static boolean local(Uri u) {
        return "https".equals(u.getScheme()) && HOST.equals(u.getAuthority());
    }
    private class Client extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
            Uri u=req.getUrl();
            if (!local(u)) return null;
            String path=u.getPath();
            if ("/".equals(path)) path="/index.html";
            if (path!=null && path.matches("/(?:diagnostics/)?[a-zA-Z0-9_-]+[.](html|js|css|svg|webp|png|jpg)")) {
                String type=path.endsWith(".js")?"application/javascript":path.endsWith(".css")?"text/css":
                    path.endsWith(".svg")?"image/svg+xml":path.endsWith(".webp")?"image/webp":
                    path.endsWith(".jpg")?"image/jpeg":path.endsWith(".png")?"image/png":"text/html";
                try {
                    return new WebResourceResponse(type,type.startsWith("image/")?null:"UTF-8",getAssets().open(path.substring(1)));
                } catch(IOException missing) { /* Reject unknown local paths. */ }
            }
            return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,null);
        }
        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
            Uri u=req.getUrl();
            if(local(u))return false;
            if(!req.isForMainFrame())return !"https".equals(u.getScheme()) && !"about:blank".equals(u.toString());
            if("mailto".equals(u.getScheme()) && req.hasGesture()){
                try { startActivity(new Intent(Intent.ACTION_SENDTO,u)); }
                catch(ActivityNotFoundException e){Toast.makeText(Museum.this,"Скопіюйте текст і адресу для надсилання",Toast.LENGTH_LONG).show();}
                return true;
            }
            if("https".equals(u.getScheme()) && req.hasGesture()){
                try { startActivity(new Intent(Intent.ACTION_VIEW,u)); }
                catch(ActivityNotFoundException e){Toast.makeText(Museum.this,"Браузер недоступний",Toast.LENGTH_SHORT).show();}
            }
            return true;
        }
        @Override public void onPageCommitVisible(WebView view,String url){splash.setVisibility(View.GONE);}
    }
    @Override protected void onCreate(Bundle state){
        super.onCreate(state);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(0xff061414);
        root.setOnApplyWindowInsetsListener((v,in)->{
            int top=in.getSystemWindowInsetTop();
            if(android.os.Build.VERSION.SDK_INT>=28 && in.getDisplayCutout()!=null)
                top=Math.max(top,in.getDisplayCutout().getSafeInsetTop());
            v.setPadding(in.getSystemWindowInsetLeft(),top,in.getSystemWindowInsetRight(),in.getSystemWindowInsetBottom());
            return in;
        });
        web=new WebView(this);
        web.setBackgroundColor(0xff061414);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new Client());
        root.addView(web);
        splash=new ImageView(this);
        splash.setImageResource(getApplicationInfo().icon);
        int size=(int)(128*getResources().getDisplayMetrics().density);
        root.addView(splash,new FrameLayout.LayoutParams(size,size,Gravity.CENTER));
        setContentView(root);
        web.loadUrl("https://"+HOST+"/index.html");
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("(function(){let d=document.querySelector('dialog[open]');if(d){d.close();return true}for(let pair of [['#museum-viewer','#mv-close'],['#drawer','#menu'],['#route','#exit']]){const el=document.querySelector(pair[0]);if(el&&!el.hidden){document.querySelector(pair[1]).click();return true}}return false})()",handled->{
            if(!"true".equals(handled)){if(web.canGoBack())web.goBack();else finish();}
        });
    }
    @Override protected void onPause(){web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();}
}
