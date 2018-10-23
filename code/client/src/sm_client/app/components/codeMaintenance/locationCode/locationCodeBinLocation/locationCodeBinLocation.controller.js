// LINT_TAG 1102A0630FE5908FA40B99B295D610BD7C3A8A401F55D944241953E61D052E4
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);

    }
}

export default LocationCodeBinLocationController;
