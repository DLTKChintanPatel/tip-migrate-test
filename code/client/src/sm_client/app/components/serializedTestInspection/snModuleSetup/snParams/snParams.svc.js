// LINT_TAG 2500F7D09C7F5A76E1477C0650348A3FAEA6ACD3C6DD5169A94E5041D005DD04
'use strict';

class SnParamsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SnParamsService( dataService );
    }
}

SnParamsService.factory.$inject = [ 'dataService' ];
export default SnParamsService;
