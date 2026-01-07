package com.rgb

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableMap
import com.facebook.react.module.annotations.ReactModule
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.rgbtools.BitcoinNetwork
import org.rgbtools.generateKeys
import org.rgbtools.restoreKeys

@ReactModule(name = RgbModule.NAME)
class RgbModule(reactContext: ReactApplicationContext) :
  NativeRgbSpec(reactContext) {
  private val coroutineScope = CoroutineScope(Dispatchers.Default + SupervisorJob())

  override fun getName(): String {
    return NAME
  }

  companion object {
    const val NAME = "Rgb"
  }

  private suspend fun resolvePromise(promise: Promise, result: String) {
    withContext(Dispatchers.Main) {
      promise.resolve(result)
    }
  }

  override fun generateKeys(bitcoinNetwork: String, promise: Promise) {
    coroutineScope.launch(Dispatchers.IO) {
      try {
        val network = when (bitcoinNetwork) {
          "MAINNET" -> BitcoinNetwork.MAINNET
          "TESTNET" -> BitcoinNetwork.TESTNET
          "TESTNET4" -> BitcoinNetwork.TESTNET4
          "REGTEST" -> BitcoinNetwork.REGTEST
          else -> throw IllegalArgumentException("Unknown BitcoinNetwork: $bitcoinNetwork")
        }

        val keys = generateKeys(bitcoinNetwork = network)
        val result = Arguments.createMap()
        result.putString("mnemonic", keys.mnemonic)
        result.putString("xpub", keys.xpub)
        result.putString("accountXpubVanilla", keys.accountXpubVanilla)
        result.putString("accountXpubColored", keys.accountXpubColored)
        result.putString("masterFingerprint", keys.masterFingerprint)
        promise.resolve(result)
      } catch (e: Exception) {
        promise.reject("GENERATE_KEYS_ERROR", e.message, e)
      }
    }
  }

  override fun restoreKeys(bitcoinNetwork: String, mnemonic: String, promise: Promise) {
    coroutineScope.launch(Dispatchers.IO) {
      try {
        val network = when (bitcoinNetwork) {
          "MAINNET" -> BitcoinNetwork.MAINNET
          "TESTNET" -> BitcoinNetwork.TESTNET
          "TESTNET4" -> BitcoinNetwork.TESTNET4
          "REGTEST" -> BitcoinNetwork.REGTEST
          else -> throw IllegalArgumentException("Unknown BitcoinNetwork: $bitcoinNetwork")
        }
        val keys = restoreKeys(bitcoinNetwork = network, mnemonic = mnemonic)
        val result = Arguments.createMap()
        result.putString("mnemonic", keys.mnemonic)
        result.putString("xpub", keys.xpub)
        result.putString("accountXpubVanilla", keys.accountXpubVanilla)
        result.putString("accountXpubColored", keys.accountXpubColored)
        result.putString("masterFingerprint", keys.masterFingerprint)
        promise.resolve(result)
      } catch (e: Exception) {
        promise.reject("RESTORE_KEYS_ERROR", e.message, e)
      }
    }
  }

}
