import Foundation

@objc(Rgb)
class Rgb: NSObject {

    @objc(generateNewKeys:withResolver:withRejecter:)
    func generateNewKeys(network: String, resolve:RCTPromiseResolveBlock,reject:RCTPromiseRejectBlock) {
        resolve(generateKeys(bitcoinNetwork: BitcoinNetwork.testnet))
  }
}
