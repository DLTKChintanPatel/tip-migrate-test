// LINT_TAG E64888769854FBB48659F469DA4A31664DD8B5028382A8EA1F6A8C7D24254EF7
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
        this.agentInfoListEscalation = {};
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.getAgentServerList();

        this.setAgentInfos();

        $scope.$on('INITIALIZE_ESCALATION_CRON', () => {
            this.setAgentInfos();
        });
    }

    setAgentInfos() {
        this.queryData = angular.copy(this.domain.agentData);
        this.TEscalationOptions = angular.copy(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.OriginalTEscalationOptions = angular.copy(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
        this.setScheduleTime();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    convertScheduleTimeToString() {
        if (this.TEscalationOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.TEscalationOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.TEscalationOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.TEscalationOptions.ScheduleType != 'Daily' ) {
            return '' + this.ScheduleIntervalNumber;
        } else {
            return '';
        }
    }

    setScheduleTime() {
        if (this.OriginalTEscalationOptions.ScheduleInterval != '') {
            let timeList = this.OriginalTEscalationOptions.ScheduleInterval.split(':');
            if (this.OriginalTEscalationOptions.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.OriginalTEscalationOptions.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTEscalationOptions.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDate = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTEscalationOptions.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.OriginalTEscalationOptions.ScheduleInterval ? Number.parseInt(this.OriginalTEscalationOptions.ScheduleInterval) : null;
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        }
        this.queryData.dateRevisedDate = new Date(this.queryData.dateRevised);
    }

    convertStringToTime(timeList, i = 0) {
        if (!timeList.length) return;
        let hh;
        let mm = 0;
        let ss = 0;
        if (timeList.length > i) {
            hh = Number.parseInt(timeList[i]);
        }
        i++;
        if (timeList.length > i) {
            mm = Number.parseInt(timeList[i]);
        }
        i++;
        if (timeList.length > i) {
            ss = Number.parseInt(timeList[i]);
            if (timeList[i].includes('PM')) {
                hh = hh == 12 ? 12 : (hh + 12);
            } else {
                hh = hh == 12 ? 0 : hh;
            }
        }
        i++;
        this.ScheduleTime = new Date();
        this.ScheduleTime.setHours(hh, mm, ss, 0);
    }

    convertTimeToString() {
        const hours = (this.ScheduleTime.getHours() % 12) ? this.ScheduleTime.getHours() % 12 : 12;
        const minutes = this.ScheduleTime.getMinutes();
        const seconds = this.ScheduleTime.getSeconds();
        const suffix = (this.ScheduleTime.getHours() > 11) ? 'PM' : 'AM';
        return '' +
            (hours < 10 ? '0' : '') +
            hours +
            ':' +
            (minutes < 10 ? '0' : '') +
            minutes +
            ':' +
            (seconds < 10 ? '0' : '') +
            seconds +
            '' +
            suffix;
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TEscalationOptions.SendCC = this.TFtoBoolean(this.TEscalationOptions.SendCC);
        agentOptionsJson["TEscalationOptions.Data"] = angular.copy(this.TEscalationOptions);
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
}

export default ScheduleController;