// LINT_TAG 7379A4DD8927B8E85149B2B9422ACEDFE53C3BE0ADAB1886E0718145C4714450
'use strict';

class ChReportsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChReportsService( dataService );
    }
}

ChReportsService.factory.$inject = [ 'dataService' ];
export default ChReportsService;
