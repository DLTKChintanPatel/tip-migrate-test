// LINT_TAG 3DED3F5E80A03FB64C2022E401A4A0ECCFFC75A287793C6F37CF768BA3179471
'use strict';

class gageRRChartService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new gageRRChartService( dataService );
    }
}

gageRRChartService.factory.$inject = [ 'dataService' ];
export default gageRRChartService;
