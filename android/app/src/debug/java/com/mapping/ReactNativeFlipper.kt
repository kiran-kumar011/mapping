package com.mapping

import android.content.Context
import android.util.Log
import com.facebook.flipper.android.AndroidFlipperClient
import com.facebook.flipper.android.utils.FlipperUtils
import com.facebook.flipper.plugins.inspector.DescriptorMapping
import com.facebook.flipper.plugins.inspector.InspectorFlipperPlugin
import com.facebook.flipper.plugins.network.NetworkFlipperPlugin
import com.facebook.flipper.plugins.network.FlipperOkhttpInterceptor
import com.facebook.react.ReactInstanceManager
import com.facebook.react.modules.network.NetworkingModule
import okhttp3.OkHttpClient

private const val TAG = "ReactNativeFlipper"

object ReactNativeFlipper {
  @JvmStatic
  fun initializeFlipper(context: Context, reactInstanceManager: ReactInstanceManager) {
    if (!FlipperUtils.shouldEnableFlipper(context)) return

    val client = AndroidFlipperClient.getInstance(context)
    client.addPlugin(InspectorFlipperPlugin(context, DescriptorMapping.withDefaults()))

    val networkFlipperPlugin = NetworkFlipperPlugin()
    NetworkingModule.setCustomClientBuilder { builder: OkHttpClient.Builder ->
      builder.addNetworkInterceptor(FlipperOkhttpInterceptor(networkFlipperPlugin))
    }
    client.addPlugin(networkFlipperPlugin)

    client.start()

    // ---- Perf monitor toggle (debug-only) using reflection ----
    // Some RN versions expose DevSupportManager methods directly; others don't.
    // Use reflection to avoid compile-time errors and enable if available.
    try {
      val dsm = reactInstanceManager.devSupportManager
      if (dsm == null) {
        Log.w(TAG, "DevSupportManager is null — cannot enable perf overlays")
        return
      }

      // helper to call method reflectively
      fun tryInvokeBooleanMethod(instance: Any, methodName: String, value: Boolean): Boolean {
        return try {
          val method = instance.javaClass.getMethod(methodName, java.lang.Boolean.TYPE)
          method.invoke(instance, java.lang.Boolean.valueOf(value))
          Log.i(TAG, "Invoked $methodName(true) on ${instance.javaClass.name}")
          true
        } catch (nsme: NoSuchMethodException) {
          Log.w(TAG, "$methodName not found on ${instance.javaClass.name}")
          false
        } catch (iae: IllegalArgumentException) {
          Log.e(TAG, "IllegalArgumentException when invoking $methodName", iae)
          false
        } catch (e: Exception) {
          Log.e(TAG, "Error invoking $methodName via reflection", e)
          false
        }
      }

      // Try UI FPS overlay
      val fpsEnabled = tryInvokeBooleanMethod(dsm, "setFpsDebugEnabled", true)

      // Try JS performance monitor
      val perfEnabled = tryInvokeBooleanMethod(dsm, "setPerformanceMonitorEnabled", true)

      // Some RN versions only have a single API — try alternate common names if needed
      if (!fpsEnabled) {
        tryInvokeBooleanMethod(dsm, "setFpsDebug", true)
      }
      if (!perfEnabled) {
        tryInvokeBooleanMethod(dsm, "setJsPerformanceMonitorEnabled", true)
      }

    } catch (e: Exception) {
      // Defensive: don't crash debug builds if reflection fails
      Log.e(TAG, "Failed to enable perf overlays via reflection", e)
    }
  }
}
