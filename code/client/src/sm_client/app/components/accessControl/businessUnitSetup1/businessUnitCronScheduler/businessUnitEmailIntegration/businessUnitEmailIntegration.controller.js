// LINT_TAG DFF7E8AA552E78B72650AFBECEB85CA40A74A32CD896694BB4D83E615FC71C5A
'use strict';
import $log from 'hlog';

import BusinessUnitCronSchedulerController from '../businessUnitCronScheduler.controller';

class BusinessUnitEmailIntegrationController extends BusinessUnitCronSchedulerController {
    constructor(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
