// LINT_TAG CF95C81273C03EB30EA7FA4F4AF3E222B4C12AE3A2C3F87AE99B370EFD875E7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout);      
    }
}

export default businessUnitGeneralInterfaceController;
