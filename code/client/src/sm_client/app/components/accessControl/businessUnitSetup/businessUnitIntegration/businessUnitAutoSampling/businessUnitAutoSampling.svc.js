// LINT_TAG 63CDACC2F50537FE3E3562269D356206EB577186EB869168FCE3E7FB9405DB05
'use strict';

class businessUnitAutoSamplingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitAutoSamplingService( dataService );
    }
}

businessUnitAutoSamplingService.factory.$inject = [ 'dataService' ];
export default businessUnitAutoSamplingService;
