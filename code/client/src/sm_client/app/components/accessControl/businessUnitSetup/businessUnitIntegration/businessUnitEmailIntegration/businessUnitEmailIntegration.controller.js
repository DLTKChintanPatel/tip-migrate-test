// LINT_TAG 85E4E8574D6338D9EF02D921C68FE4E112F07960AA0D810C5BB3F38EE99F31E8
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
