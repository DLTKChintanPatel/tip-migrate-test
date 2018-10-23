// LINT_TAG CAF39865A1598175814A56AD9C5FB5B951D24BDF1FBE84E3FF02D8A6827AA980
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope);

    }
}

export default LocationCodeBinLocationController;
