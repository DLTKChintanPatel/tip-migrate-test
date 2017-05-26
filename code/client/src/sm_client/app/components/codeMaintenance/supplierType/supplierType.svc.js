'use strict';
import $log from 'hlog';

class SupplierTypeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  static factory (dataService) {
    return new SupplierTypeService(dataService);
  }
}

SupplierTypeService.factory.$inject = ['dataService'];
export default SupplierTypeService;