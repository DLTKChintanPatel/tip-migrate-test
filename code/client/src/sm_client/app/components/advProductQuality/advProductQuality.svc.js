// LINT_TAG EEAD5A91BC4D41ABE2DBB09704E05E37B69791A9DA9BA5B4003FD45E29FA476E
'use strict';

class AdvProductQualityService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getApqData ( params ) {
        return this.dataService.getApqData( params ).then( result => result.data );
    }

    getApqAuxiliaryData ( params ) {
        return this.dataService.getApqAuxiliaryData( params ).then( result => result.data );
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getSavedCustomElementDataForApq(params) {
        return this.dataService.getSavedCustomElementDataForApq(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    saveCustomElementDataForApq(params) {
        return this.dataService.saveCustomElementDataForApq(params).then(result => result.data);
    }

    updateRecordsToElementsRelation(params) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getApqTypesToCreate() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getApqTypesToCreate(params).then(result => result.data);
    }

    processToNextStatus(params) {
        return this.dataService.processToNextAPQStatus(params).then(result => result.data);
    }

    getApqTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.APQ_TYPE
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

    getApqTypeHist(params) {
        return this.dataService.getApqTypeHist(params).then(result => result.data);
    }

    saveOrUpdateApqRecord(params) {
        return this.dataService.saveOrUpdateApqRecord(params).then(result => result.data);
    }

    reverseApqRecord(params) {
        return this.dataService.reverseApqRecord(params).then(result => result.data);
    }

    getApqProcessReportTypeList( params ) {
        return this.dataService.getApqProcessReportList(params).then(result => result.data);
    }

    getApqTypeToRptTypeRelList( params ) {
        return this.dataService.getApqTypeToRptTypeRelList(params).then(result => result.data);
    }

    downloadProcessReport( params ) {
        return this.dataService.downloadApqProcessReport(params);
    }

    reassignApqRecord(params) {
        return this.dataService.reassignApqRecord(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AdvProductQualityService( dataService );
    }
}

AdvProductQualityService.factory.$inject = [ 'dataService' ];
export default AdvProductQualityService;
