// LINT_TAG 895921FCE2DCECA77B1FE3580FE7875AA657B6A31C93CFF24C3583E38BF2BA60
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
