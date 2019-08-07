// LINT_TAG 44090F7F11AC3CE5F5533B7A75202F8F5641194E85AB288FBFABD1E764433BEC
'use strict';
import $log from 'hlog';

import BusinessUnitIntegrationController from '../businessUnitIntegration.controller';

class BusinessUnitEmailIntegrationController extends BusinessUnitIntegrationController {
    constructor(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$scope = $scope;
        this.domain = businessUnitEmailIntegrationDomain;
        this.businessUnitEmailIntegrationService = businessUnitEmailIntegrationService;
    }

    booleanToTF(val) {
        return val == "true" ? "T" : "F";
    }

    TFtoBoolean(val) {
        return val == "T" ? "true" : "false";
    }
}

export default BusinessUnitEmailIntegrationController;
