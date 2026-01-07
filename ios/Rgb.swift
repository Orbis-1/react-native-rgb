import Foundation


@objc(RgbSwiftHelper)
public class RgbSwiftHelper: NSObject {
  @objc
  public static func _generateKeys(_ bitcoinNetwork: String) -> NSDictionary {
    let network: BitcoinNetwork
    switch bitcoinNetwork.uppercased() {
    case "MAINNET":
      network = .mainnet
    case "TESTNET":
      network = .testnet
    case "TESTNET4":
      network = .testnet4
    case "REGTEST":
      network = .regtest
    default:
      fatalError("Unknown BitcoinNetwork: \(bitcoinNetwork)")
    }
    
    let keys = generateKeys(bitcoinNetwork: network)
    return [
      "mnemonic": keys.mnemonic,
      "xpub": keys.xpub,
      "accountXpubVanilla": keys.accountXpubVanilla,
      "accountXpubColored": keys.accountXpubColored,
      "masterFingerprint": keys.masterFingerprint,
    ] as NSDictionary
  }
  
  @objc
  public static func _restoreKeys(_ bitcoinNetwork: String, mnemonic: String) -> NSDictionary {
    let network: BitcoinNetwork
    switch bitcoinNetwork.uppercased() {
    case "MAINNET":
      network = .mainnet
    case "TESTNET":
      network = .testnet
    case "TESTNET4":
      network = .testnet4
    case "REGTEST":
      network = .regtest
    default:
      fatalError("Unknown BitcoinNetwork: \(bitcoinNetwork)")
    }
    
    do{
      let keys = try restoreKeys(bitcoinNetwork: network, mnemonic: mnemonic)
      return [
        "mnemonic": keys.mnemonic,
        "xpub": keys.xpub,
        "accountXpubVanilla": keys.accountXpubVanilla,
        "accountXpubColored": keys.accountXpubColored,
        "masterFingerprint": keys.masterFingerprint,
      ] as NSDictionary
    } catch {
      let errorData = ["error": error.localizedDescription]
      return errorData as NSDictionary
    }
  }
}
