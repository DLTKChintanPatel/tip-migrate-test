// LINT_TAG 7515CD23BF2D20440B1A574176704772E6ECBB9B8829D69C031629493D595EC0
'use strict';

class RiskManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRskData ( params ) {
        return this.dataService.getRskData( params ).then( result => result.data );
    }

    getRskAuxiliaryData ( params ) {
        return this.dataService.getRskAuxiliaryData( params ).then( result => result.data );
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getSavedCustomElementDataForRsk(params) {
        return this.dataService.getSavedCustomElementDataForRsk(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    saveCustomElementDataForRsk(params) {
        return this.dataService.saveCustomElementDataForRsk(params).then(result => result.data);
    }

    updateRecordsToElementsRelation(params) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getRskTypesToCreate() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getRskTypesToCreate(params).then(result => result.data);
    }

    processToNextStatus(params) {
        return this.dataService.processToNextRSKStatus(params).then(result => result.data);
    }

    getRskTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.RSK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.TYPE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getRskTypeHist(params) {
        return this.dataService.getRskTypeHist(params).then(result => result.data);
    }

    saveOrUpdateRskRecord(params) {
        return this.dataService.saveOrUpdateRskRecord(params).then(result => result.data);
    }

    reverseRskRecord(params) {
        return this.dataService.reverseRskRecord(params).then(result => result.data);
    }

    getRskProcessReportTypeList( params ) {
        return this.dataService.getRskProcessReportList(params).then(result => result.data);
    }

    getRskTypeToRptTypeRelList( params ) {
        return this.dataService.getRskTypeToRptTypeRelList(params).then(result => result.data);
    }

    downloadProcessReport( params ) {
        return this.dataService.downloadRskProcessReport(params);
    }

    reassignRskRecord(params) {
        return this.dataService.reassignRskRecord(params).then(result => result.data);
    }

    getRskTaskPlanList ( request ) {
        return this.dataService.getRskTaskPlanList( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiskManagementService( dataService );
    }
}

RiskManagementService.factory.$inject = [ 'dataService' ];
export default RiskManagementService;

