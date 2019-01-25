// LINT_TAG B76C601EE224D5A021454E65F9758FEDAF2EFBFB8D99DDFBC6C7D28160168961
'use strict';

class ProcessCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessCodeService( dataService );
    }
}

ProcessCodeService.factory.$inject = [ 'dataService' ];
export default ProcessCodeService;