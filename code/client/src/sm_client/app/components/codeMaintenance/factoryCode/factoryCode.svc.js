// LINT_TAG 36C214A60EB321D68A4335DFE65A27A794E84AF3B7BE58B3386BE41AE26459CE
'use strict';

class FactoryCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryCodeService( dataService );
    }
}

FactoryCodeService.factory.$inject = [ 'dataService' ];
export default FactoryCodeService;
