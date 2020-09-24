// LINT_TAG AA2FCCF8091397C12CC0F5BB2CB4513B5081BC2C1811A69020DD258F8E53AB7E
'use strict';

class APQVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new APQVoidService( dataService );
    }
}

APQVoidService.factory.$inject = [ 'dataService' ];
export default APQVoidService;
