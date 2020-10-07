// LINT_TAG 2409B901BF83F68BBA82934412A2EC5178AFC15225C852E33989FAB900B8521A
'use strict';
import $log from 'hlog';
import businessUnitLetterDistribution from '../businessUnitLetterDistribution.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TSRLetterDistOptions.Data';
const NAN_VALUE = NaN;

class scheduleController extends businessUnitLetterDistribution {
    constructor(businessUnitLetterDistributionService, dataService, $state, businessUnitLetterDistributionDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('schedule', dataService, businessUnitLetterDistributionDomain, businessUnitSetupDomain, businessUnitLetterDistributionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitLetterDistributionDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};
        this.getActiveRecords();

        if (!this.objectIsEmpty(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data'])) {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
            this.setScheduleTime();
        }
        $scope.$on('CANCEL_LETTER_DISTRIBUTION_CHANGES', () => {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
            this.setScheduleTime();
        });
        $scope.$on('SAVE_LETTER_DISTRIBUTION_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_LETTER_DISTRIBUTION_CRON', () => {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
            this.setScheduleTime();
        });
    }

    setScheduleTime() {
        if (this.interfaceAgentOptionsData.ScheduleInterval != '') {
            let timeList = this.interfaceAgentOptionsData.ScheduleInterval.split(':');
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDate = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.interfaceAgentOptionsData.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = '';
                this.ScheduleIntervalNumber = this.interfaceAgentOptionsData.ScheduleInterval ? Number.parseInt(this.interfaceAgentOptionsData.ScheduleInterval) : null;
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = '';
            }
        }
        this.queryData.dateRevisedDate = new Date(this.queryData.dateRevised);
        if (this.interfaceAgentOptionsData.NoOfDaysToPurgeLog == null || this.interfaceAgentOptionsData.NoOfDaysToPurgeLog == undefined) {
            this.interfaceAgentOptionsData.NoOfDaysToPurgeLog = 90;
        }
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

    convertScheduleTimeToString() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.interfaceAgentOptionsData.ScheduleType != 'Daily' ) {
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

    saveScheduleData() {
        let agentOptionsJson = {};
        this.setDefaultScheduleForLetterDistribution();
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsJson[AGENT_OPTION_KEY].ScheduleInterval = this.convertScheduleTimeToString();
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.queryData.agentServer
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : [];
                    this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                    this.setScheduleTime();
                }
            });
    }

    getActiveRecords() {
        this.getServerInfo();
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.interfaceAgentOptionsData.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.interfaceServer = data.data.agentServers;
                this.interfaceServer.sort();
            } else {
                this.interfaceServer = [];
            }
        });
    }

    hourMinuteTimeValidation() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }

    refreshDataFields() {
        let params = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.userData.businessUnit
        };
        this.dataService.getAgentInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData = data.agentInfoList[0] ? data.agentInfoList[0] : [];
                    this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }

    setDefaultScheduleForLetterDistribution() {
        if (this.isNullOrEmpty(this.ScheduleDate) || angular.equals(this.ScheduleDate, NAN_VALUE)) {
            this.interfaceAgentOptionsData.ScheduleType = "";
            return;
        }
        let defaultTime = new Date();
        defaultTime.setHours(0, 0, 0); //hour, min, sec
        this.ScheduleTime = angular.copy(defaultTime);
        this.interfaceAgentOptionsData.ScheduleInterval = "";
        this.interfaceAgentOptionsData.ScheduleType = 'Monthly';
    }

    handleDeliveryDateFieldEditOption() {
        if (this.interfaceAgentOptionsData.EnableAutomateEmail == "F") {
            this.ScheduleDate = "";
        }
    }
}

export default scheduleController;
