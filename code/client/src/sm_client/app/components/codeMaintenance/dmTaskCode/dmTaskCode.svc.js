// LINT_TAG 7E0507E5385429E90A57A3203B0941EBC46C17BECBFC4451ABAC3E1E7D248FAC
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