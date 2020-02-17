// LINT_TAG 9A6A5A989F9F3C42255568AEF8CD144B050D255025B84651E3FCDB3C77688A27
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import EmailIntegrationEscalationController from '../emailIntegrationEscalation.controller';
import lodash from 'lodash';

class ScheduleController extends EmailIntegrationEscalationController {
    constructor(dataService, businessUnitSetupDomain, emailEscalationScheduleService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('schedule', dataService, businessUnitSetupDomain, emailEscalationScheduleService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.domain = businessUnitSetupDomain;
        this.emailEscalationScheduleService = emailEscalationScheduleService;
        this.agentServerList = [];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.getAgentServerList();

        $scope.$on('INITIALIZE_ESCALATION_CRON', () => {
            this.setAgentInfos();
        });
    }

    valueChanged() {
        this.recordEdited = true;
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TEscalationOptions.SendCC = this.TFtoBoolean(this.TEscalationOptions.SendCC);
        agentOptionsJson["TEscalationOptions.Data"] = angular.copy(this.TEscalationOptions);
        this.validateScheduleTime();
        agentOptionsJson["TEscalationOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.domain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.agentInfoListEscalation.agentServer
        };
        this.emailEscalationScheduleService.saveAgentsInfo(params)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.agentInfoListEscalation = angular.copy(data.agentInfo);
                    this.queryData = angular.copy(data.agentInfo);
                    this.OriginalTEscalationOptions = angular.copy(data.agentInfo.agentOptions['TEscalationOptions.Data']);
                    this.setScheduleTime();
                    this.TEscalationOptions = angular.copy(this.OriginalTEscalationOptions);
                    this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEscalationOptions = angular.copy(this.OriginalTEscalationOptions);
        this.agentInfoListEscalation = angular.copy(this.queryData);
        this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
        this.setScheduleTime();
    }

    getAgentServerList() {
        this.emailEscalationScheduleService.getAgentServers().then(data => {
            if (data.agentServers) {
                this.agentServerList = data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    hourMinuteTimeValidation() {
        if (this.TEscalationOptions.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.TEscalationOptions.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.adminLoginId = rows[0].loginId;
        this.TEscalationOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    refreshDataFields() {
        this.getAgentDetailForEscalation();
    }

    validateScheduleTime() {
        if (this.TEscalationOptions.ScheduleType) {
            if (this.TEscalationOptions.ScheduleType == 'Daily') {
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Weekly') {
                if (!this.ScheduleDay) {
                    this.ScheduleDay = this.daysList[1];
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Monthly') {
                this.ScheduleDay = '';
                if (!this.ScheduleDate) {
                    this.ScheduleDay = 1;
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Minutes') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber ? this.ScheduleIntervalNumber : 60;
            } else if (this.TEscalationOptions.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber ? this.ScheduleIntervalNumber : 1;
            }
        }
    }
}

export default ScheduleController;