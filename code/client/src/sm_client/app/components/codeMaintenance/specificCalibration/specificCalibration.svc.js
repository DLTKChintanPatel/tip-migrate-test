'use strict';

class SpecificCalibrationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SpecificCalibrationService( dataService );
    }
}

SpecificCalibrationService.factory.$inject = [ 'dataService' ];
export default SpecificCalibrationService;
