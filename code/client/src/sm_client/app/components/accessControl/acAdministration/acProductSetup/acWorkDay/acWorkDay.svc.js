// LINT_TAG 3FC4F2768AEA8CB09854CCE82AE78B05CA526A3B182D4D49123D731EFD53AF75
'use strict';

class AcWorkDayService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AcWorkDayService( dataService );
    }
}

AcWorkDayService.factory.$inject = [ 'dataService' ];
export default AcWorkDayService;