'use strict';
import $log from 'hlog';

class SupplierTypeService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getSupplierType(request) {
      return this.dataService.getSupplierType(request).then(result => result.data);
  }

  createSupplierType(request) {
      return this.dataService.createSupplierType(request).then(result => result.data);
  }

  updateSupplierType(request) {
      return this.dataService.updateSupplierType(request).then(result => result.data);
  }

  reactivateSupplierType(request){
      return this.dataService.reactivateSupplierType(request).then(result => result.data);
  }

  deleteSupplierType(request) {
      return this.dataService.deleteSupplierType(request).then(result => result.data);
  }

  getSupplierTypeGridColumns() {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'Supplier Type'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Description'
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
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