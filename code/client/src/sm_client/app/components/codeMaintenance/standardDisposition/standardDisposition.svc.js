// LINT_TAG 69BE4E9A15FF2BE7AA517F23B512CE5FE64A88F132E0CF0597B2B4FE56C11A7D
'use strict';

class StandardDispositionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardDispositionService( dataService );
    }
}

StandardDispositionService.factory.$inject = [ 'dataService' ];
export default StandardDispositionService;