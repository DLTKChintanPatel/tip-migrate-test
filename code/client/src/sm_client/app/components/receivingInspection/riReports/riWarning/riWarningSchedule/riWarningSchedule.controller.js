// LINT_TAG 49427613C0515F89CDE1728A7EB0A5B69A973B2399EC2FCF6FCB9DAF720646AB
'use strict';
import $log from 'hlog';
import RiWarningController from '../riWarning.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class RiWarningScheduleController extends RiWarningController {
    constructor(dataService, riWarningDomain, riWarningService, riWarningScheduleService, $state, $stateParams, $q, $scope, $timeout) {
        super('riwarningschedule', dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = riWarningDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.riWarningScheduleService = riWarningScheduleService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('tip:logout', () => {
            $log.info("riClauseToCommon tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.recordEdited = false;
        this.tRIWarningOptions = {};
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];

        this.getAgentDetailRiWarningSchedule();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    convertScheduleTimeToString() {
        if (this.OriginalTRIWarningOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.OriginalTRIWarningOptions.ScheduleType != 'Daily') {
            return '' + this.ScheduleIntervalNumber;
        } else {
            return '';
        }
    }

    setScheduleTime() {
        if (this.OriginalTRIWarningOptions.ScheduleInterval != '') {
            let timeList = this.OriginalTRIWarningOptions.ScheduleInterval.split(':');
            if (this.OriginalTRIWarningOptions.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDay = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTRIWarningOptions.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.OriginalTRIWarningOptions.ScheduleInterval ? Number.parseInt(this.OriginalTRIWarningOptions.ScheduleInterval) : null;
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

    getAgentDetailRiWarningSchedule() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "RIWARNING",
            "interfaceType": "REPORTS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                this.queryData = angular.copy(data.data.agentInfoList[0]);
                this.tRIWarningOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.OriginalTRIWarningOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.setScheduleTime();
            } else {
                this.tRIWarningOptions = {};
            }
        });
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        agentOptionsJson["TRIWarningOptions.Data"] = angular.copy(this.tRIWarningOptions);
        agentOptionsJson["TRIWarningOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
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
                    this.queryData = angular.copy(data.agentInfo);
                    this.OriginalTRIWarningOptions = angular.copy(data.agentInfo.agentOptions['TRIWarningOptions.Data']);
                    this.tRIWarningOptions = angular.copy(this.OriginalTRIWarningOptions);
                    this.setScheduleTime();
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.tRIWarningOptions = angular.copy(this.OriginalTRIWarningOptions);
        this.setScheduleTime();
    }
}

export default RiWarningScheduleController;
