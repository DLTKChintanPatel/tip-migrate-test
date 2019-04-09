// LINT_TAG 953DCE8C843B5644022827A2239E21F87F56DC84C8973EAE27C4DFE7CF4BE1C6
'use strict';

class gageRRAppraiserService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getGageRrDetailsResults(request) {
        return this.dataService.getGageRrDetailsResults(request).then(result => result.data); 
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new gageRRAppraiserService( dataService );
    }
}

gageRRAppraiserService.factory.$inject = [ 'dataService' ];
export default gageRRAppraiserService;
