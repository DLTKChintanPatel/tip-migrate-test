import CountryCodeService from './countryCode.svc';
import CountryCodeDomain from './countryCode.domain';

export function countryCodeServiceFactory($injector: any) {
    return $injector.get('countryCodeService');
  }
  
  export const countryCodeServiceProvider = {
    provide: CountryCodeService,
    useFactory: countryCodeServiceFactory,
    deps: ['$injector']
  };

  export function countryCodeDomainFactory($injector: any) {
    return $injector.get('countryCodeDomain');
  }
  
  export const countryCodeDomainProvider = {
    provide: CountryCodeDomain,
    useFactory: countryCodeDomainFactory,
    deps: ['$injector']
  };
  