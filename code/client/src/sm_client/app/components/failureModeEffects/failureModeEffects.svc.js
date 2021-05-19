// LINT_TAG 6D4B9682143BDD46F9C23038D016F84D96925FEEACBD890EE2BD458E0E3523FC
'use strict';

class FailureModeEffectsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFmeData ( params ) {
        return this.dataService.getFmeData( params ).then( result => result.data );
    }

    getFmeAuxiliaryData ( params ) {
        return this.dataService.getFmeAuxiliaryData( params ).then( result => result.data );
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getSavedCustomElementDataForFme(params) {
        return this.dataService.getSavedCustomElementDataForFme(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    saveCustomElementDataForFme(params) {
        return this.dataService.saveCustomElementDataForFme(params).then(result => result.data);
    }

    updateRecordsToElementsRelation(params) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getFmeTypesToCreate() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getFmeTypesToCreate(params).then(result => result.data);
    }

    processToNextStatus(params) {
        return this.dataService.processToNextFMEStatus(params).then(result => result.data);
    }

    getFmeTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.FME_TYPE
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

    getFmeTypeHist(params) {
        return this.dataService.getFmeTypeHist(params).then(result => result.data);
    }

    saveOrUpdateFmeRecord(params) {
        return this.dataService.saveOrUpdateFmeRecord(params).then(result => result.data);
    }

    reverseFmeRecord(params) {
        return this.dataService.reverseFmeRecord(params).then(result => result.data);
    }

    getFmeProcessReportTypeList( params ) {
        return this.dataService.getFmeProcessReportList(params).then(result => result.data);
    }

    getFmeTypeToRptTypeRelList( params ) {
        return this.dataService.getFmeTypeToRptTypeRelList(params).then(result => result.data);
    }

    downloadProcessReport( params ) {
        return this.dataService.downloadFmeProcessReport(params);
    }

    reassignFmeRecord(params) {
        return this.dataService.reassignFmeRecord(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FailureModeEffectsService( dataService );
    }
}

FailureModeEffectsService.factory.$inject = [ 'dataService' ];
export default FailureModeEffectsService;
