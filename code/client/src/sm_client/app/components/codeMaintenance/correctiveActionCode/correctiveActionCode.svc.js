// LINT_TAG B8BB18279704475B319581A540A023028AA95D896BAD9321C80C49A844707B0F
'use strict';

class CorrectiveActionCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CorrectiveActionCodeService( dataService );
    }
}

CorrectiveActionCodeService.factory.$inject = [ 'dataService' ];
export default CorrectiveActionCodeService;