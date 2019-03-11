// LINT_TAG 90E60DE4DC0C51F84E76DAD111246E43A45C1D937F57397B411BE939A82AA5FB
'use strict';

class SnParamsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SnParamsService( dataService );
    }
}

SnParamsService.factory.$inject = [ 'dataService' ];
export default SnParamsService;
