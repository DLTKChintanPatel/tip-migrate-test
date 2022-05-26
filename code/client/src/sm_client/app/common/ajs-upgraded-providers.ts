import DataService from './dataservice/dataService';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';
import PartCriticalityCodeDomain from '../components/codeMaintenance/partCriticalityCode/partCriticalityCode.domain';
import { PartCriticalityCodeQueryService } from '../components/codeMaintenance/partCriticalityCode/partCriticalityCodeQuery/partCriticalityCodeQuery.service';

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

export const partCriticalityCodeDomainServiceProvider = getService('partCriticalityCodeDomain', PartCriticalityCodeDomain);
export const partCriticalityCodeQueryServiceProvider = getService('partCriticalityCodeQuery', PartCriticalityCodeQueryService);


// this list will contain all the angular js services that are not screen-specific but used by all as global service
// Please remove once migration done.
export const commonAJSProviders = [dataServiceProvider, messageDialogBoxServiceProvider]

// this list will contain the angular services that are screen-specific
// but used by several other components outside the scope of the screen-specific module.
// E.g 1. tcDetailService is being used by shopFloorExecution, Ip inspection
// 2. domain services can be used in UI configuration screens
// Instructions:
// Please remove once migration done.
// Also it is recommended to put a comment besides each provider added into list to explain the reason and dependents
export const sharedAJSProviders = [ 
  partCriticalityCodeDomainServiceProvider, // Used by part criticality code child components, will delete after migrating part criticality code.
  //partCriticalityCodeQueryServiceProvider,
];