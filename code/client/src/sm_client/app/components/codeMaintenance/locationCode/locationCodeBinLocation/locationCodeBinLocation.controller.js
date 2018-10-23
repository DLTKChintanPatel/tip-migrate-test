// LINT_TAG 235A47421EA56BE85B9D0742DFED3BBE17EE569D8DC6AC92F51E6B0665231A3D
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);

    }
}

export default LocationCodeBinLocationController;
