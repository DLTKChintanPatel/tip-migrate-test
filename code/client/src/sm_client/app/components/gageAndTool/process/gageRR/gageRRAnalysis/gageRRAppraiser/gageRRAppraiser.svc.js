// LINT_TAG A8EE73EB75E5686E5C22B0C9CA6A10D8AA34FF36D1DD99F16518519D409227A8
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
