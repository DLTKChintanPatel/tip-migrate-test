import DataService from './dataservice/dataService';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';

import PartGroupDomain from '../components/codeMaintenance/partGroup/partGroup.domain';
import { NotificationService } from './notification/notification.svc';
import tcDetailService from '../components/traceableConfiguration/tcDetail/tcDetail.svc';
export const rootScopeProvider = {
  provide: '$rootScope',
  useFactory: ($injector: any) => $injector.get('$rootScope'),
  deps: ['$injector']
}
// generic AngularJS Service converter
export function getService <T> (serviceName: string, service: T) {
  return {
      provide: service, 
      useFactory: ($injector: any) => $injector.get(serviceName), 
      deps: ['$injector']
  }
}

export const dataServiceProvider = getService('dataService', DataService);
export const messageDialogBoxServiceProvider = getService('messageDialogBoxService', MessageDialogBoxService);
export const notificationServiceProvider = getService('notificationService', NotificationService);

export const partGroupDomainServiceProvider = getService('partgroupdomain', PartGroupDomain);
export const tcDetailServiceProvider = getService('tcDetailService', tcDetailService);

// this list will contain all the angular js services that are not screen-specific but used by all as global service
// Please remove once migration done.
export const commonAJSProviders = [dataServiceProvider, messageDialogBoxServiceProvider, notificationServiceProvider]

// this list will contain the angular services that are screen-specific
// but used by several other components outside the scope of the screen-specific module.
// E.g 1. tcDetailService is being used by shopFloorExecution, Ip inspection
// 2. domain services can be used in UI configuration screens
// Instructions:
// Please remove once migration done.
// Also it is recommended to put a comment besides each provider added into list to explain the reason and dependents
export const sharedAJSProviders = [ 
  partGroupDomainServiceProvider,
  tcDetailServiceProvider
];