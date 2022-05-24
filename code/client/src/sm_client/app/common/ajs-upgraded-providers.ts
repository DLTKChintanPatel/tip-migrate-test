import DataService from './dataservice/dataService';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';

export function dataServiceFactory($injector: any) {
  return $injector.get('dataService');
}

export const dataServiceProvider = {
  provide: DataService,
  useFactory: dataServiceFactory,
  deps: ['$injector']
};

export function messageDialogBoxServiceFactory($injector: any) {
  return $injector.get('messageDialogBoxService');
}

export const messageDialogBoxServiceProvider = {
  provide: MessageDialogBoxService,
  useFactory: messageDialogBoxServiceFactory,
  deps: ['$injector']
};

// generic AngluarJS Service converter
export function getService <T> (serviceName: string, service: T) {
  return {
      provide: service, 
      useFactory: ($injector: any) => $injector.get(serviceName), 
      deps: ['$injector']
  }
}

export const rootScopeProvider = {
  provide: '$rootScope',
  useFactory: ($injector: any) => $injector.get('$rootScope'),
  deps: ['$injector']
}


export const commonAJSProviders = [dataServiceProvider, messageDialogBoxServiceProvider]