'use strict';
import $log from 'hlog';

class SupplierApprovalService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  static factory (dataService) {
    return new SupplierApprovalService(dataService);
  }
}

SupplierApprovalService.factory.$inject = ['dataService'];
export default SupplierApprovalService;