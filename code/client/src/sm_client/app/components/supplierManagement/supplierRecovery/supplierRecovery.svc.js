// LINT_TAG D675D75B18F0743827EAE8C053BBE1F13E2320E16D47408E8492078C70C59070
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class SupplierRecoveryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDelimiter() {
        return this.dataService.getSystemDelimiter();
    }

    getGridColumns(lang, $scope, thisCompile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'referenceDocument',
                "caption":   lang.REFERENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang.DOCUMENT_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateAdded',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang.ENTERED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.enteredBy) {
                        container.append(`${options.data.enteredBy} `);
                        container.append(thisCompile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownEnteredBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'enteredByName',
                "caption":   lang.ENTERED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "caption":   lang.LABOR_HOURS,
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "caption":   lang.LABOR_RATE,
            },
            {
                "alignment": 'center',
                "dataField": 'laborCost',
                "caption":   lang.LABOR_COST,
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "caption":   lang.OTHER_COST,
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "caption":   lang.MATERIAL_COST,
            },
            {
                "alignment": 'center',
                "dataField": 'totalCost',
                "caption":   lang.TOTAL_COST
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang.RECOVERY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "caption":   lang.RECOVERED_AMOUNT
            },
            {
                "alignment":    'center',
                "dataField":    'processedBy',
                "caption":      lang.PROCESSED_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.processedBy) {
                        container.append(`${options.data.processedBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownProcessedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            }
        ];
        return columns;
    }

    getSpecificRemarks(params) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "CA";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getSQMData(params) {
        return this.dataService.getSupplierRecovery(params).then(result => result.data);
    }

    getSupplierRecoveryDocumentTypeList(params) {
        return this.dataService.getSupplierRecoveryDocumentTypeList(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierRecoveryService(dataService);
    }
}
SupplierRecoveryService.factory.$inject = [ 'dataService' ];
export default SupplierRecoveryService;