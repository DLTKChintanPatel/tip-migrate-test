// LINT_TAG 80F96503261081FB12AE996ADFF553056F59C48D242F47DA8D17C5C2A4377989
'use strict';

class ChangeManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCmAuxiliaryData ( params ) {
        return this.dataService.getCmAuxiliaryData( params ).then( result => result.data );
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    updateRecordsToElementsRelation(params) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getCmData(params) {
        return this.dataService.getCmData(params).then(result => result.data);
    }

    getSavedCustomElementData(params) {
        return this.dataService.getSavedCustomElementData(params).then(result => result.data);
    }

    saveCustomElementDataForCm(params) {
        return this.dataService.saveCustomElementDataForCm(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangeManagementService( dataService );
    }
}

ChangeManagementService.factory.$inject = [ 'dataService' ];
export default ChangeManagementService;
