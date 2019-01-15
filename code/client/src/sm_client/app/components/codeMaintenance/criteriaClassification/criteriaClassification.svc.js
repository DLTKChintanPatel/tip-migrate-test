// LINT_TAG 38980E56AAB946E9E936B682FCF0F70EE3D98A2584F2CB90CA7DB29832ECCA70
'use strict';

class CriteriaClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveClassCode(params) {
        return this.dataService.updateSaveClassCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CriteriaClassificationService( dataService );
    }
}

CriteriaClassificationService.factory.$inject = [ 'dataService' ];
export default CriteriaClassificationService;