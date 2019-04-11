// LINT_TAG A2E3F2C9EF01955613E6FB288A35C944C1D31F59EBAA16AF116122CF0555A49A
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
