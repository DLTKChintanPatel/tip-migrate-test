'use strict';
import $log from 'hlog';

class SupplierTypeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  
  getSupplierTypeGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: 'Supplier Type'
            }, 
            {
                alignment: 'center',
                dataField: 'amSn',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'scheduledDate',
                caption: 'Business Unit'
            }
        ];
        return columns;
  }

  static factory (dataService) {
    return new SupplierTypeService(dataService);
  }
}

SupplierTypeService.factory.$inject = ['dataService'];
export default SupplierTypeService;