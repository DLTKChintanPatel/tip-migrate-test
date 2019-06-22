// LINT_TAG 5B6CD28E5960DF57CAA90D700EAAAFDB057F62DDB68A8086D6D32610CBC64654
'use strict';

class FederalSupplyClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FederalSupplyClassificationService( dataService );
    
    
    }
    
}

FederalSupplyClassificationService.factory.$inject = [ 'dataService' ];
export default FederalSupplyClassificationService;
