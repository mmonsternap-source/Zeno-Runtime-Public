package com.zero.shell

import android.app.Activity
import android.os.Bundle
import com.zero.engine.ZenoRuntimeHost
import com.zero.engine.ZenoRuntimeSession

/**
 * Zeno 公开模板极简启动壳（不含核心引擎源码）
 */
class MainActivity : Activity() {

    private var session: ZenoRuntimeSession? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        session = ZenoRuntimeHost.attach(this, savedInstanceState)
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        session?.onWindowFocusChanged(hasFocus)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        session?.onBackPressed() ?: super.onBackPressed()
    }

    override fun onResume() {
        super.onResume()
        session?.onResume()
    }

    override fun onPause() {
        super.onPause()
        session?.onPause()
    }

    override fun onDestroy() {
        session?.onDestroy()
        session = null
        super.onDestroy()
    }
}
