// LINT_TAG 6384F5D892609F184D615F2C02ACA9D3602987318BC81130594AE25FA046CBC3
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEscalationController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.emailIntegrationEscalationService = emailIntegrationEscalationService;
        this.vari = this.dataService.returnLanguage();

        this.agentServer = null;
        this.agentServerList = [ "Oracle", "Deltek" ];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.adminLoginId = rows[0].loginId;
    }
}

export default EmailIntegrationEscalationController;
