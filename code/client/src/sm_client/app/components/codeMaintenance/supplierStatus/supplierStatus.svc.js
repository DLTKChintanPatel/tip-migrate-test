'use strict';
import $log from 'hlog';

class SupplierStatusService
{
  constructor (dataService) {
      this.dataService = dataService;
  }


  getSupplierStatusGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'auditType',
                caption: 'MRP Status'
            }, 
            {
                alignment: 'center',
                dataField: 'amSn',
                caption: 'Status'
            }, 
            {
                alignment: 'center',
                dataField: 'scheduledDate',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: 'Applies To Supplier'
            }, 
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: 'Applies To Part'
            }, 
            {
                alignment: 'center',
                dataField: 'dateStarted',
                caption: 'Applies To Commodity'
            }
        ];
        return columns;
  }

  static factory (dataService) {
    return new SupplierStatusService(dataService);
  }
}

SupplierStatusService.factory.$inject = ['dataService'];
export default SupplierStatusService;