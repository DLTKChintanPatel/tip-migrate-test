// LINT_TAG 9BD8010E3558CB9FAA2F0CC50A3D94AEA7DF57163F6EEA6EBF60A280EB05F345
'use strict';
import $log from 'hlog';

import BusinessUnitIntegrationController from '../businessUnitIntegration.controller';

class BusinessUnitEmailIntegrationController extends BusinessUnitIntegrationController {
    constructor(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, businessUnitEmailIntegrationDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.$scope = $scope;
        this.domain = businessUnitEmailIntegrationDomain;
        this.businessUnitEmailIntegrationService = businessUnitEmailIntegrationService;

        this.getAgentDetail();
    }

    getAgentDetail() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "EMAIL",
            "interfaceType": "CRONS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            let p = 1;
            // if (data.data.agentDetail) {
            //     this.domain.agentDetail = data.data.agentDetail;
            // } else {
            //     this.domain.agentDetail = [];
            // }
        });
    }
}

export default BusinessUnitEmailIntegrationController;
