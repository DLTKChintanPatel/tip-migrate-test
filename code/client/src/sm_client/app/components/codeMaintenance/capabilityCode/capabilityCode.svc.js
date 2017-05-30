'use strict';
import $log from 'hlog';

class CapabilityCodeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  static factory (dataService) {
    return new CapabilityCodeService(dataService);
  }
}

CapabilityCodeService.factory.$inject = ['dataService'];
export default CapabilityCodeService;

			
