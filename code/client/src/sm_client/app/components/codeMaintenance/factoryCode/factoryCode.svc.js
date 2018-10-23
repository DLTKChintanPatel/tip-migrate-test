// LINT_TAG F439ED3CF9B8887165445B3E43E57885AFAFFF2FA921981C5F26647640FAE170
'use strict';

class FactoryCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FactoryCodeService( dataService );
    }
}

FactoryCodeService.factory.$inject = [ 'dataService' ];
export default FactoryCodeService;
