// LINT_TAG 98B7EE22AAE539FB6280A128C238238041C5773F5BF7ED62AC3FE76858F5F52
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