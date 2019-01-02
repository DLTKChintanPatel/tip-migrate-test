'use strict';

class TrainingManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TrainingManagementService( dataService );
    }
}

TrainingManagementService.factory.$inject = [ 'dataService' ];
export default TrainingManagementService;
