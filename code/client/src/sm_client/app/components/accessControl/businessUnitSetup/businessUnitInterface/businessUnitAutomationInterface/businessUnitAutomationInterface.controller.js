// LINT_TAG CF95C81273C03EB30EA7FA4F4AF3E222B4C12AE3A2C3F87AE99B370EFD875E7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitAutomationInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitAutomationInterface', dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout);      
    }
}

export default businessUnitAutomationInterfaceController;
