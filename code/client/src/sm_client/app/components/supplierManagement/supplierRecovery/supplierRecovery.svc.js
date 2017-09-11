'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierRecoveryService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getDelimiter(){
        return this.dataService.getSystemDelimiter();
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'supplierId',
                caption: lang.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'CANumber',
                caption: lang.CA_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'refDoc',
                caption: lang.REFERENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'docType',
                caption: lang.DOCUMENT_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'dateAdded',
                caption: lang.DATE_ADDED,
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'enteredBy',
                caption: lang.ENTERED_BY,
            },
            {
                alignment: 'center',
                dataField: 'enteredByName',
                caption: lang.ENTERED_BY_NAME
            },
            {
                alignment: 'center',
                dataField: 'laborHours',
                caption: lang.LABOR_HOURS,
            },
            {
                alignment: 'center',
                dataField: 'laborRate',
                caption: lang.LABOR_RATE,
            },
            {
                alignment: 'center',
                dataField: 'laborCost',
                caption: lang.LABOR_COST,
            },
            {
                alignment: 'center',
                dataField: 'otherCost',
                caption: lang.OTHER_COST,
            },
            {
                alignment: 'center',
                dataField: 'materialCost',
                caption: lang.MATERIAL_COST,
            },
            {
                alignment: 'center',
                dataField: 'totalCost',
                caption: lang.TOTAL_COST
            },
            {
                alignment: 'center',
                dataField: 'recoveryStatus',
                caption: lang.RECOVERY_STATUS
            },
            {
                alignment: 'center',
                dataField: 'recoveredAmount',
                caption: lang.RECOVERED_AMOUNT
            },
            {
                alignment: 'center',
                dataField: 'processedBy',
                caption: lang.PROCESSED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateProcessed',
                caption: lang.DATE_PROCESSED
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }
        ];
        return columns;
    }

    getSpecificRemarks(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "SR";
        params.rStatus = "R";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getSQMData(params) {
        // TODO make call;
        return [];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierRecoveryService(dataService);
    }

}
SupplierRecoveryService.factory.$inject = ['dataService'];
export default SupplierRecoveryService;