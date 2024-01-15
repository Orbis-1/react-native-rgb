#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(Rgb, NSObject)

RCT_EXTERN_METHOD(generateNewKeys:(NSString)network
                 withResolver:(RCTPromiseResolveBlock)resolve
                 withRejecter:(RCTPromiseRejectBlock)reject)


@end
