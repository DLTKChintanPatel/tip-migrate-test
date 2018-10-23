// LINT_TAG E388C7F2EDA960CDE6A1129D848DDFB2AAE890C4C5F08B03E307226D41F815A
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);

    }
}

export default LocationCodeBinLocationController;
