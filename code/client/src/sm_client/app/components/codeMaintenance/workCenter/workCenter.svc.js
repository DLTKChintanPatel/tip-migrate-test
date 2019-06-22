'use strict';

class WorkCenterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WorkCenterService( dataService );
    }
}

WorkCenterService.factory.$inject = [ 'dataService' ];
export default WorkCenterService;