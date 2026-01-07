import Foundation

@objc
@objcMembers
public class AppConstants: NSObject {
  @objc public static let shared = AppConstants()
  
  let rgbDirName = ""
  var appContext: Any? = nil
  var rgbDir: URL? = nil
  let backupName = "%s.rgb_backup"
  
  let testnetElectrumURL = "ssl://electrum.iriswallet.com:50013"
  let testnet4ElectrumURL = "ssl://electrum.iriswallet.com:50053"
  
  let regtestElectrumURL = "electrum.rgbtools.org:50041"
  let mainnetElectrumUrl = "ssl://electrum.iriswallet.com:50003"
  
  let proxyConsignmentEndpoint = "rpcs://proxy.iriswallet.com/0.2/json-rpc"
  let rgbDefaultPrecision: UInt8 = 0
  let defaultFeeRate: Float = 50.0
  
  private let mainnetUrls = [
    "ssl://electrum.iriswallet.com:50003",
    "https://blockstream.info/api"
  ]
  private var callCount = 0
  
  private override init() {
    super.init()
  }
  
  @objc public func initContext() {
    let fileManager = FileManager.default
    let documentsPath = fileManager.urls(for: .documentDirectory, in: .userDomainMask)[0]
    rgbDir = documentsPath.appendingPathComponent(rgbDirName)
    
    // Create directory if it doesn't exist
    if let rgbDir = rgbDir {
      try? fileManager.createDirectory(at: rgbDir, withIntermediateDirectories: true, attributes: nil)
    }
  }
  
  @objc public func ensureInitialized() {
    if rgbDir == nil {
      initContext()
    }
  }
  
  @objc public func getElectrumUrl(network: String) -> String {
    switch network.uppercased() {
    case "TESTNET":
      return testnetElectrumURL
    case "TESTNET4":
      return testnet4ElectrumURL
    case "REGTEST":
      return regtestElectrumURL
    case "MAINNET":
      return getNextMainnetUrl()
    default:
      return testnetElectrumURL
    }
  }
  
  private func getNextMainnetUrl() -> String {
    let url = mainnetUrls[callCount % mainnetUrls.count]
    callCount += 1
    return url
  }
}

