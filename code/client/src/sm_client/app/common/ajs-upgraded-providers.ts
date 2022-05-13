import DataService from './dataservice/dataService';
import MessageDialogBoxService from '../components/messageDialogBox/messageDialogBox.service';
import CountryCodeService from '../components/codeMaintenance/countryCode/countryCode.svc';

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

export function countryCodeServiceFactory($injector: any) {
  return $injector.get('countryCodeService');
}

export const countryCodeServiceProvider = {
  provide: CountryCodeService,
  useFactory: countryCodeServiceFactory,
  deps: ['$injector']
};

// using for Domains only now
export function getDomainService <T> (serviceName: string, service: T) {
  return {
      provide: service, 
      useFactory: ($injector: any) => $injector.get(serviceName), 
      deps: ['$injector']
  }
}
