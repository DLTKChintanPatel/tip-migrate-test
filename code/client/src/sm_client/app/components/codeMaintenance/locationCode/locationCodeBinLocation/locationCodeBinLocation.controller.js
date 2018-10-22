'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);

    }
}

export default LocationCodeBinLocationController;
