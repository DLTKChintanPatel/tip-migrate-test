'use strict';
import $log from 'hlog';

class SupplierStatusService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  static factory (dataService) {
    return new SupplierStatusService(dataService);
  }
}

SupplierStatusService.factory.$inject = ['dataService'];
export default SupplierStatusService;