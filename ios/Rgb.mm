#import "Rgb.h"

// Import Swift bridging header - CocoaPods will generate this automatically
// The header name follows the pattern: <PodName>-Swift.h
#if __has_include(<Rgb/Rgb-Swift.h>)
#import <Rgb/Rgb-Swift.h>
#elif __has_include("Rgb-Swift.h")
#import "Rgb-Swift.h"
#endif

// Macro to execute work on a background thread and catch Objective-C exceptions
#define EXEC_ASYNC(methodBlock) \
  dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{ \
    @try { methodBlock } \
    @catch (NSException *exception) { \
      [self rejectPromise:reject withError:exception.reason ?: @"Unknown error"]; \
    } \
  });

@implementation Rgb

// Helpers to ensure promise resolution/rejection happen on the main thread
- (void)resolvePromise:(RCTPromiseResolveBlock)resolve withResult:(id)result {
  dispatch_async(dispatch_get_main_queue(), ^{
    if (resolve) {
      resolve(result);
    }
  });
}

- (void)rejectPromise:(RCTPromiseRejectBlock)reject withError:(NSString *)errorMessage {
  dispatch_async(dispatch_get_main_queue(), ^{
    if (reject) {
      reject(@"ERROR", errorMessage ?: @"Unknown error", nil);
    }
  });
}

- (NSDictionary *)generateKeys:(NSString *)bitcoinNetwork {
    return [RgbSwiftHelper _generateKeys:bitcoinNetwork];
}

- (void)generateKeys:(NSString *)bitcoinNetwork
             resolve:(RCTPromiseResolveBlock)resolve
              reject:(RCTPromiseRejectBlock)reject
{
    EXEC_ASYNC({
        NSDictionary *result = [RgbSwiftHelper _generateKeys:bitcoinNetwork];
        [self resolvePromise:resolve withResult:result];
    });
}

- (void)restoreKeys:(NSString *)bitcoinNetwork
           mnemonic:(NSString *)mnemonic
            resolve:(RCTPromiseResolveBlock)resolve
             reject:(RCTPromiseRejectBlock)reject
{
    EXEC_ASYNC({
        NSDictionary *result = [RgbSwiftHelper _restoreKeys:bitcoinNetwork mnemonic:mnemonic];
        NSString *errorMessage = result[@"error"];
        if (errorMessage != nil) {
            dispatch_async(dispatch_get_main_queue(), ^{
                if (reject) {
                    reject(@"RESTORE_KEYS_ERROR", errorMessage, nil);
                }
            });
        } else {
            [self resolvePromise:resolve withResult:result];
        }
    });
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
