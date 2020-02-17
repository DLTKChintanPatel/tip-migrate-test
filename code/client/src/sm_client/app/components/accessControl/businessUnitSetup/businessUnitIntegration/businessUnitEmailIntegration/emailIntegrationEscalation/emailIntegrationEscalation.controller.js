// LINT_TAG B278338BAAE5783918497282B9FC54813724447A548FBA16DF19C9B52C0EADC9
'use strict';
import $log from 'hlog';
import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class EmailIntegrationEscalationController extends BusinessUnitEmailIntegrationController {
    constructor(name, dataService, businessUnitEmailIntegrationDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitEmailIntegrationDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.emailIntegrationEscalationService = emailIntegrationEscalationService;
        this.domain = businessUnitEmailIntegrationDomain;
        this.vari = this.dataService.returnLanguage();
        this.TEscalationOptions = {};
        this.Scope = $scope;

        if (this.domain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.getAgentDetailForEscalation();
        });

        this.getAgentDetailForEscalation();
    }

    getAgentDetailForEscalation() {
        let params = {
            "businessUnit":  this.domain.currentBuRecord.businessUnit,
            "agentType":     "ESCALATION",
            "interfaceType": "CRONS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                // this.agentInfoListEscalation = angular.copy(data.data.agentInfoList[0]);
                // this.queryData = angular.copy(data.data.agentInfoList[0]);
                // this.TEscalationOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEscalationOptions.Data']);
                // this.OriginalTEscalationOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEscalationOptions.Data']);
                // this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
                // this.setScheduleTime();
                this.domain.agentData = angular.copy(data.data.agentInfoList[0]);
                this.Scope.$broadcast('INITIALIZE_ESCALATION_CRON');
            } else {
                // this.agentInfoListEscalation = {};
                // this.TEscalationOptions = {};
                this.domain.agentData = {};
                this.Scope.$broadcast('INITIALIZE_ESCALATION_CRON');
            }
        });
    }

    changeStatus() {
        const agent = this.domain.agentData;

        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": this.convertScheduleTimeToString(),
            "scheduleType":     this.TEscalationOptions.ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED
        };

        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData.agentStatus = agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED;
                    this.getAgentDetailForEscalation();
                }
            });
    }

    refreshDataFields() {
        this.getAgentDetailForEscalation();
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default EmailIntegrationEscalationController;

