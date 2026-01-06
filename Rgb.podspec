require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "Rgb"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => min_ios_version_supported }
  s.source       = { :git => "https://www.github.com/Orbis-1/react-native-rgb.git", :tag => "#{s.version}" }

  s.source_files = "ios/**/*.{h,m,mm,swift,cpp}"
  s.private_header_files = "ios/**/*.h"
    
  s.vendored_frameworks = "ios/rgb_libFFI.xcframework"
  s.preserve_paths = "ios/rgb_libFFI.xcframework"

  install_modules_dependencies(s)
end
