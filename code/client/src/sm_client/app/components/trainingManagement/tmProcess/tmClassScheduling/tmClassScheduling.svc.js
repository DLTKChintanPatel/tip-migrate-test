// LINT_TAG 295232FC29A2561CD55DA46AF74473749E410825B2FD4441C12E9B4BED56FEAF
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
