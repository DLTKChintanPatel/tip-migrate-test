// LINT_TAG 6475D7CC2192AAF7C610EC1CC8D6DA198EA7EFE3FF1AD0021DDB725485270E6E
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
