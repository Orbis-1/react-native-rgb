import Foundation

// Swift implementation helper for Rgb module

@objc(RgbSwiftHelper)
public class RgbSwiftHelper: NSObject {
  /// Must return NSString because JS spec declares `multiply` returns `string`
  @objc
  public static func multiply(_ a: Double, b: Double) -> NSString {
    // Your custom logic; currently just scales `a`
    let keys = generateKeys(bitcoinNetwork: BitcoinNetwork.testnet4)
    return String(keys.mnemonic) as NSString
  }
}
