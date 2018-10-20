// LINT_TAG 37BF5AE4FABCAA548541F38E90640A83EF7CF53EAC938914FDC0F66CA0B364B1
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
