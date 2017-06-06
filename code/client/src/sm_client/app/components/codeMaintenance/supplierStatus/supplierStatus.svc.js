'use strict';
import $log from 'hlog';

class SupplierStatusService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getSupplierStatusList(request) {
      return this.dataService.getSupplierStatusList(request).then(result => result.data);
  }

  createSupplierStatus(request) {
      return this.dataService.createSupplierStatus(request).then(result => result.data);
  }

  updateSupplierStatus(request) {
      return this.dataService.updateSupplierStatus(request).then(result => result.data);
  }

  deleteSupplierStatus(request) {
      return this.dataService.deleteSupplierStatus(request).then(result => result.data);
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
                dataField: 'supplierStatus',
                caption: 'Status'
            }, 
            {
                alignment: 'center',
                dataField: 'statusDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToSupplier',
                caption: 'Applies To Supplier'
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToPart',
                caption: 'Applies To Part'
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToCommodity',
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