// LINT_TAG A538CDC5D44E9E8D6C7DCE3FF6D1D173B5D5CEE05663B40ADD96C9EAE10B604A
'use strict';

class DMTaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTaskCodeService( dataService );
    }
}

DMTaskCodeService.factory.$inject = [ 'dataService' ];
export default DMTaskCodeService;