// LINT_TAG 299962C10C0BF4205FE623ABF22DA4E31ADF8B69C46A026C51996DCFE5CAF20F
'use strict';

class TmClassSchedulingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmClassSchedulingService( dataService );
    }
}

TmClassSchedulingService.factory.$inject = [ 'dataService' ];
export default TmClassSchedulingService;
