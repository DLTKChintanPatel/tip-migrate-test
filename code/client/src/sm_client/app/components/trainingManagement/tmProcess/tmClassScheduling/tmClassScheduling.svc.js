// LINT_TAG DE1847DA38DEA978DB7D5E36E7052B63A420F043DA1FFA95016628E6C31C2331
'use strict';

class TmClassSchedulingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmClassSchedulingService( dataService );
    }
}

TmClassSchedulingService.factory.$inject = [ 'dataService' ];
export default TmClassSchedulingService;
