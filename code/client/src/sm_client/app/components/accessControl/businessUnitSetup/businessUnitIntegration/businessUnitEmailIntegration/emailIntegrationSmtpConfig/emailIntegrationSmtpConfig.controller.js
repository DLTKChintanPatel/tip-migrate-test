// LINT_TAG 340314A78099FF53E986C3DDBAF3B10E921C2BAB4773AD786FF59DB56699E5B9
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationSmtpConfigController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationSmtpConfigService, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, businessUnitSetupDomain, emailIntegrationSmtpConfigService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.emailIntegrationSmtpConfigService = emailIntegrationSmtpConfigService;
        this.vari = this.dataService.returnLanguage();

        this.agentServer = null;
        this.agentServerList = [ "Oracle", "Deltek" ];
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

export default EmailIntegrationSmtpConfigController;
