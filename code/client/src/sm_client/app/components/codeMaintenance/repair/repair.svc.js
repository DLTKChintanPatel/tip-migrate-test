// LINT_TAG 88E7430850CA809CE0CFFB7E5F274A5B2D34E7139C49A97150CD804C46729559
'use strict';

class RepairService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RepairService( dataService );
        }
    
}

RepairService.factory.$inject = [ 'dataService' ];
export default RepairService;
