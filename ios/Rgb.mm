#import "Rgb.h"

// Import Swift bridging header - CocoaPods will generate this automatically
// The header name follows the pattern: <PodName>-Swift.h
#if __has_include(<Rgb/Rgb-Swift.h>)
#import <Rgb/Rgb-Swift.h>
#elif __has_include("Rgb-Swift.h")
#import "Rgb-Swift.h"
#endif

@implementation Rgb
- (NSString *)multiply:(double)a b:(double)b {
    // Call Swift implementation (Swift returns an NSString *)
    return [RgbSwiftHelper multiply:a b:b];
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeRgbSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"Rgb";
}

@end
