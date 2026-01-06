package com.rgb

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule
import org.rgbtools.BitcoinNetwork
import org.rgbtools.generateKeys

@ReactModule(name = RgbModule.NAME)
class RgbModule(reactContext: ReactApplicationContext) :
  NativeRgbSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  // Example method
  // See https://reactnative.dev/docs/native-modules-android
  override fun multiply(a: Double, b: Double): String {
    return generateKeys(bitcoinNetwork = BitcoinNetwork.TESTNET4).mnemonic
  }

  companion object {
    const val NAME = "Rgb"
  }
}
