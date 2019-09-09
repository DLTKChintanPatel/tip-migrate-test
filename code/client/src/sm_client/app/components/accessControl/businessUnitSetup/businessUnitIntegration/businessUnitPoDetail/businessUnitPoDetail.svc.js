// LINT_TAG 56594639EB45068D7477E9ED1EF9B32ACB23FC661C96532C4A46320BD4425898
'use strict';

class businessUnitPoDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitPoDetailService( dataService );
    }
}

businessUnitPoDetailService.factory.$inject = [ 'dataService' ];
export default businessUnitPoDetailService;
