'use strict';
import $log from 'hlog';

class AuditListService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  static factory (dataService) {
    return new AuditListService(dataService);
  }
}

AuditListService.factory.$inject = ['dataService'];
export default AuditListService;

			
