// LINT_TAG 6FF4849342763AC8E6F31807C36AD209D0DFFA9B47CA9FADF24C73D2007347B3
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

  reactivateSupplierStatus(request) {
      return this.dataService.reactivateSupplierStatus(request).then(result => result.data);
  }

  deleteSupplierStatus(request) {
      return this.dataService.deleteSupplierStatus(request).then(result => result.data);
  }

  getSupplierStatusGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'statusCode',
                caption: lang.MRP_STATUS,
                cellTemplate: function (container, options) {
                        container.addClass('tip-blue-background');
                        container[0].innerText = options.data.statusCode? options.data.statusCode : '';
                } 
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'supplierStatus',
                caption: lang.STATUS
            }, 
            {
                alignment: 'center',
                dataField: 'statusDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToSupplier',
                caption: lang.APPLIES_TO_SUPPLIER,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToSupplier == 'T' || data.appliesToSupplier == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToPart',
                caption: lang.APPLIES_TO_PART,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToPart == 'T' || data.appliesToPart == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            }, 
            {
                alignment: 'center',
                dataField: 'appliesToCommodity',
                caption: lang.APPLIES_TO_COMMODITY,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCommodity == 'T' || data.appliesToCommodity == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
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
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
  }

  static factory (dataService) {
    return new SupplierStatusService(dataService);
  }
}

SupplierStatusService.factory.$inject = ['dataService'];
export default SupplierStatusService;