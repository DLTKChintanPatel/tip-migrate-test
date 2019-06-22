// LINT_TAG AD4F6B7B9297535B66B3CDF6B41397B5970910833F3910D887ACB6C3393EA5B3
'use strict';
import $log from 'hlog';
import DefaultCalibrationController from './defaultCalibration.controller';

class DefaultCalibrationStateController extends DefaultCalibrationController {
    constructor ( dataService, defaultcalibrationdomain, defaultCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'defaultcalibration', dataService, defaultcalibrationdomain, defaultCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "DefaultCalibrationStateController activate" );
        super.activate();
    }
}

export default DefaultCalibrationStateController;