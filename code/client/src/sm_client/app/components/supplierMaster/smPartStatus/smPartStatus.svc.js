// LINT_TAG 7C00B763DCB29748D82CD23F96C31CE43800359B569A3476338085F0566898C
'use strict';
import $log from 'hlog';

class smPartStatusService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMPartStatusData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":       userData.restrictSupplier,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        return this.dataService.getSMPartStatus(request).then(result => result.data);
    }

    validatePartNumber(request) {
        return this.dataService.validatePartNum(request).then(result => result.data);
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

    getListGridColumns(lang, srSetup, $scope, $compile) {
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
                "allowEditing": false,
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.COMMODITY_CODE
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
                "alignment":    'center',
                "dataField":    'effectiveFrom',
                "dataType":     'date',
                "allowEditing": srSetup.partStatusEffectiveFrom  == "F" ? true : false,
                "caption":      lang.PART_STATUS_EFFECTIVE_FROM
            },
            {
                "alignment":    'center',
                "dataField":    'effectiveTo',
                "dataType":     'date',
                "allowEditing": srSetup.partStatusEffectiveTo == "F" ? true : false,
                "caption":      lang.PART_STATUS_EFFECTIVE_TO
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly',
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
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly',
                "aption":       lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORGANIZATION,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.hostOrganization ? options.data.hostOrganization : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.BU
            },
            {
                "alignment":          'center',
                "dataField":          'usesSubTierSuppliers',
                "dataType":           'boolean',
                "caption":            lang.USES_SUB_TIER_SUPPLIERS,
                "calculateCellValue": function (data) {
                    let cellvalue = data.usesSubTierSuppliers == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            }

        ];
        return columns;
    }

    getSmTypeListGridColumns(lang, $scope, $compilel) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.SM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.SM_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'smTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smPartStatusService(dataService);
    }
}

smPartStatusService.factory.$inject = [ 'dataService' ];
export default smPartStatusService;
