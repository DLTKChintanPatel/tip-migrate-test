// LINT_TAG D1E8FA76B79573A83072793D74B8F9B6229DE428D24D10371FCCD2C7D769C1B4
'use strict';

class ChEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChEscalationService( dataService );
    }
}

ChEscalationService.factory.$inject = [ 'dataService' ];
export default ChEscalationService;