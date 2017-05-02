'use strict';
import $log from 'hlog';

class AuditIdentificationService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

    
    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = ['dataService'];
export default AuditIdentificationService;
