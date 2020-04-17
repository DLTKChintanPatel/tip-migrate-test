// LINT_TAG 5915AD5FA163174ED1BE4AA191C037924CE47782EA2AFDCE3F95114200BDC5AA
'use strict';
import BusinessUnitEmailIntegrationController from './businessUnitEmailIntegration.controller';

class BusinessUnitEmailIntegrationStateController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitEmailIntegration', dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default BusinessUnitEmailIntegrationStateController;
