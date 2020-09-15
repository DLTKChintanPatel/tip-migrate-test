// LINT_TAG 3C1F62755773A10E54F58F30770946308BA49ACFF03B5DB3F7D78CB8E94FFFD2
'use strict';

class AdvProductQualityService {
    constructor ( dataService ) {
        this.dataService = dataService;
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

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AdvProductQualityService( dataService );
    }
}

AdvProductQualityService.factory.$inject = [ 'dataService' ];
export default AdvProductQualityService;
