// LINT_TAG 6F00974D01854D888A89D0974BAC9E123E4FF8AD92B7AEB9B3D21CA52A397F99
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEscalationController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout) {
        super('emailIntegrationEscalation', dataService, businessUnitSetupDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.emailIntegrationEscalationService = emailIntegrationEscalationService;
        this.vari = this.dataService.returnLanguage();

        this.agentServer = null;
        this.agentServerList = [];
        this.agentInfoListEscalation = {};
        this.TEscalationOptions = {};
        this.agentServerList = [ "Oracle", "Deltek" ];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];

        this.getAgentDetailForEscalation();
        this.getAgentServerList();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    convertScheduleTimeToString() {
        if (this.OriginalTEscalationOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.OriginalTEscalationOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.OriginalTEscalationOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.OriginalTEscalationOptions.ScheduleType != 'Daily' ) {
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
                this.ScheduleDay = Number.parseInt(timeList[i++]);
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
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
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
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.agentServerList = data.data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    getAgentDetailForEscalation() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "ESCALATION",
            "interfaceType": "CRONS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            let p = 1;
            if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                this.agentInfoListEscalation = angular.copy(data.data.agentInfoList[0]);
                this.queryData = angular.copy(data.data.agentInfoList[0]);
                this.TEscalationOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEscalationOptions.Data']);
                this.OriginalTEscalationOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEscalationOptions.Data']);
                this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
                this.setScheduleTime();
            } else {
                this.agentInfoListEscalation = {};
                this.TEscalationOptions = {};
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
        this.TEscalationOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    triggerRunOnce() {
        if (this.queryData && this.queryData.agentType) {
            let params = {
                "mrpType":      this.queryData.mrpType, //CRONS
                "agentType":    this.queryData.agentType, //ESCALATION
                "businessUnit": this.queryData.businessUnit
            };
            this.dataService.runOnceAgentBackgroundProcessHostToStg(params)
                .then(result => result.data)
                .then(data => {
                    if (data.messageType == 'ERROR' && data.message) {
                        // this.showWarningMessage(data2.message);
                    } else {
                        //TODO: update log
                    }
                    this.getAgentLog();
                });
        }
    }
}

export default EmailIntegrationEscalationController;

