// LINT_TAG A45FCA91ACAE47FE4B5E8FF6ECBA526B0BC8FF92B5967F0ED616C0F5649E4959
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
