// LINT_TAG F32FF8273587DD30AD30DDAC08EB03B0E68F31F49DCDC1BCEB148253CE27DBEE
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationSmtpConfigController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationSmtpConfigService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('emailIntegrationSmtpConfig', dataService, businessUnitSetupDomain, emailIntegrationSmtpConfigService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.emailIntegrationSmtpConfigService = emailIntegrationSmtpConfigService;
        this.vari = this.dataService.returnLanguage();

        this.agentServer = null;
        this.agentServerList = [];
        this.agentInfoListEmail = {};
        this.TEmailOptions = {};
        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.getAgentDetailForEmail();
        });

        this.getAgentDetailForEmail();
        this.getAgentServerList();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TEmailOptions.SMTPUseTLS = this.TFtoBoolean(this.TEmailOptions.SMTPUseTLS);
        this.TEmailOptions.SMTPUserAuth = this.TFtoBoolean(this.TEmailOptions.SMTPUserAuth);
        agentOptionsJson["TEmailOptions.Data"] = angular.copy(this.TEmailOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.domain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.agentInfoListEmail.agentServer
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.queryData = angular.copy(data.agentInfo);
                    this.agentInfoListEmail = angular.copy(data.agentInfo);
                    this.TEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    this.OriginalTEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                    this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEmailOptions = angular.copy(this.OriginalTEmailOptions);
        this.agentInfoListEmail = angular.copy(this.queryData);
        this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
        this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
    }

    getAgentServerList() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.agentServerList = data.data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    getAgentDetailForEmail() {
        let params = {
            "businessUnit":  this.domain.currentBuRecord.businessUnit,
            "agentType":     "EMAIL",
            "interfaceType": "CRONS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            let p = 1;
            if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                this.agentInfoListEmail = angular.copy(data.data.agentInfoList[0]);
                this.queryData = angular.copy(data.data.agentInfoList[0]);
                this.TEmailOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.OriginalTEmailOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
            } else {
                this.agentInfoListEmail = {};
                this.TEmailOptions = {};
            }
        });
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.adminLoginId = rows[0].loginId;
        this.TEmailOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    testConnection() {
        let params = {
            "smtpServer":   this.TEmailOptions.SMTPServer,
            "smtpPort":     this.TEmailOptions.SMTPPort,
            "smtpUsername": this.TEmailOptions.SMTPUserName,
            "smtpPassword": this.TEmailOptions.SMTPPwd,
            "smtpUserAuth": this.TFtoBoolean(this.TEmailOptions.SMTPUserAuth),
            "smtpUseTls":   this.TFtoBoolean(this.TEmailOptions.SMTPUseTLS),
        };
        this.dataService.testSMTPConnection(params)
            .then(result => result.data)
            .then(data => {
                this.showWarningMessage(data.message);
            });
    }
}

export default EmailIntegrationSmtpConfigController;
