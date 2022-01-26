// LINT_TAG FFE35A749EA68CC496EF957D6B6A19FB23B507D890B88CA1F42D707F48B14F39
'use strict';
import $log from 'hlog';
import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEscalationController extends BusinessUnitEmailIntegrationController {
    constructor(name, dataService, businessUnitEmailIntegrationDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, businessUnitEmailIntegrationDomain, emailIntegrationEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.emailIntegrationEscalationService = emailIntegrationEscalationService;
        this.domain = businessUnitEmailIntegrationDomain;
        this.vari = this.dataService.returnLanguage();
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.TEscalationOptions = {};
        this.agentInfoListEscalation = {};
        this.Scope = $scope;

        if (this.domain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.getAgentDetailForEscalation();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("emailIntegrationEscalationController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout", event);
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.getAgentDetailForEscalation();
    }

    setAgentInfos() {
        this.queryData = angular.copy(this.domain.agentData);
        this.agentInfoListEscalation = angular.copy(this.domain.agentData);
        this.TEscalationOptions = angular.copy(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.OriginalTEscalationOptions = angular.copy(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
        this.setScheduleTime();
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
                this.domain.agentData = angular.copy(data.data.agentInfoList[0]);
                this.Scope.$broadcast('INITIALIZE_ESCALATION_CRON');
            } else {
                this.domain.agentData = {};
                this.Scope.$broadcast('INITIALIZE_ESCALATION_CRON');
            }
        });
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

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.recordEdited) {
                    if (this.name != 'emailIntegrationEscalationController') {
                        this.showWarningMessage('SAVE_DATA_WARNING');
                    }
                    event.preventDefault();
                }
                doLogout = false;

                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return doLogout;
    }
}

export default EmailIntegrationEscalationController;

