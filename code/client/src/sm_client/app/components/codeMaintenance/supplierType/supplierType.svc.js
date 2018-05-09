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

  getSupplierTypeGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'vendorType',
                caption: lang.SUPPLIER_TYPE
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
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