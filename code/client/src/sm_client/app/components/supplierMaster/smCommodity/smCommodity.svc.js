// LINT_TAG 96477CB56A889E82BEF789C59E6683247FE1427244B5C936256AA345AE2AB073
'use strict';
import $log from 'hlog';

class smCommodityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":       userData.restrictSupplier,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        return this.dataService.getSMList(request).then(result => result.data);
    }

    getSmTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getSmTypeList(request).then(result => result.data);
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode":       data.siteCode,
            "businessUnit":   userData.businessUnit,
            "smsn":           data.smsn,
            "typeRev":        data.typeRev,
            "smType":         data.smType
        };
        return this.dataService.getSmRecord(request).then(result => result.data);
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            // {
            //     allowEditing: false,
            //     alignment: 'center',
            //     dataField: 'siteCode',
            //     caption: lang.SITE_CODE
            // },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "caption":      lang.COMMODITY_CODE,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.commRefNum ? options.data.commRefNum : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'commDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang.SM_SUPPLIER_STATUS,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'datetime',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smCommodityService(dataService);
    }
}

smCommodityService.factory.$inject = [ 'dataService' ];
export default smCommodityService;
