// LINT_TAG 3FDE079A51F0C97C3D944C458089342AD3997BF82E95072DC83BB948934F7238
'use strict';
import $log from 'hlog';

class smStatusUpdateService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    loadSupplierStatus(request) {
        return this.dataService.getSupplierStatus(request).then(result => result.data);
    }

    getSupplierStatusList(request) {
        return this.dataService.getSupplierStatusList(request).then(result => result.data);
    }

    saveSupplierStatus(request, hideLoadPanel) {
        return this.dataService.saveSupplierStatus(request, hideLoadPanel).then(result => result.data);
    }

    getSupplierStatusGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang.PART_SUPPLIER_STATUS,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'newStatus',
                "caption":      lang.SM_MRP_STATUS
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'statusDescription',
                "caption":      lang.MRP_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'creason',
                "caption":   lang.REASON_STATUS_CHANGED
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.REVISED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.loginid) {
                        container.append(`${options.data.loginid} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'CDatetime',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smStatusUpdateService(dataService);
    }
}

smStatusUpdateService.factory.$inject = [ 'dataService' ];
export default smStatusUpdateService;
