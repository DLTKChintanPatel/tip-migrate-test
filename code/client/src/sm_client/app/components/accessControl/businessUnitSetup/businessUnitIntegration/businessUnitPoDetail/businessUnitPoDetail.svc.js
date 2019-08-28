// LINT_TAG 9B91326FD0B695FD9F42E8390A8FC2DA34989C871CDA76A73689E8F8D7B7841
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
