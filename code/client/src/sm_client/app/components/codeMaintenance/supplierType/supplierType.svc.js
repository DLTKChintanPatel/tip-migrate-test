// LINT_TAG BA40C139B2105934875003FC5FF73414B22A7E3FB65C280E1F4D49C554CCF0A0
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

  getSupplierTypeGridColumns(lang, $scope, $compile) {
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
                dataType: 'date',
                caption: lang.DATE_REVISED
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.revisedBy) {
                        container.append(`${options.data.revisedBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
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