// LINT_TAG 122DE3E9324650F786477E901F0B11F7DE35CF5DE9C428A59AB42E1533E230FE
'use strict';
import $log from 'hlog';
import RiWarningController from '../riWarning.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class RiWarningScheduleController extends RiWarningController {
    constructor(dataService, riWarningDomain, riWarningService, riWarningScheduleService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('riwarningschedule', dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = riWarningDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.riWarningScheduleService = riWarningScheduleService;
        this.messageDialogBoxService = messageDialogBoxService;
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
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.enableDisableBtn = this.getVariMessage("ACTIVE_AGENT");
        this.isRunOnceHidden = false;
        this.isActiveDeactivateHidden = false;

        this.getAgentDetailRiWarningSchedule();

        this.interfaceServer = [];
        this.getServerInfo();
        this.screenIsViewOnly = this.domain.accessType != 'E';
    }

    valueChanged() {
        this.recordEdited = true;
    }

    convertScheduleTimeToString() {
        if (this.tRIWarningOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.tRIWarningOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.tRIWarningOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.tRIWarningOptions.ScheduleType != 'Daily') {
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
                this.ScheduleDate = Number.parseInt(timeList[i++]);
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
                this.isRunOnceHidden = this.queryData.agentStatus != 'Stopped';
                this.isActiveDeactivateHidden = this.queryData.agentStatus != 'Stopped';
                this.enableDisableBtn = this.getVariMessage(this.queryData.agentStatus == 'Stopped' ? "ACTIVE_AGENT" : "DEACTIVATE_AGENT");
                this.tRIWarningOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.OriginalTRIWarningOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.PageContent = angular.copy(this.tRIWarningOptions.PageContent);
                this.setScheduleTime();
            } else {
                this.tRIWarningOptions = {};
            }
        });
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.tRIWarningOptions.PageContent = angular.copy(this.PageContent);
        agentOptionsJson["TRIWarningOptions.Data"] = angular.copy(this.tRIWarningOptions);
        agentOptionsJson["TRIWarningOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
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
                    this.recordEdited = false;
                    this.queryData = angular.copy(data.agentInfo);
                    this.OriginalTRIWarningOptions = angular.copy(data.agentInfo.agentOptions['TRIWarningOptions.Data']);
                    this.tRIWarningOptions = angular.copy(this.OriginalTRIWarningOptions);
                    this.PageContent = angular.copy(this.tRIWarningOptions.PageContent);
                    this.setScheduleTime();
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.tRIWarningOptions = angular.copy(this.OriginalTRIWarningOptions);
        this.PageContent = angular.copy(this.tRIWarningOptions.PageContent);
        this.setScheduleTime();
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    triggerRunOnce() {
        if (this.queryData && this.queryData.agentType) {
            let params = {
                "mrpType":       this.queryData.mrpType,
                "agentType":     this.queryData.agentType,
                "interfaceType": this.queryData.interfaceType,
                "businessUnit":  this.queryData.businessUnit
            };
            this.dataService.runOnceAgentBackgroundProcessSendEmail(params)
                .then(result => result.data)
                .then(data => {
                    if (data.messageType == 'ERROR' && data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.messageType == 'INFO') {
                        this.showWarningMessage(data.message);
                        this.queryData.agentStatus = 'RunOnce';
                    }
                });
        }
    }

    changeAgentStatus() {
        let params = {
            "agentStatusPk":    this.queryData.agentStatusPk,
            "status":           this.queryData.agentStatus == "Stopped" ? "Active" : "Stopped",
            "scheduleInterval": this.tRIWarningOptions.ScheduleInterval,
            "scheduleType":     this.tRIWarningOptions.ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          this.queryData.mrpType
        };
        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.getAgentDetailRiWarningSchedule();
                }
            });
    }

    hourMinuteTimeValidation() {
        if (this.tRIWarningOptions.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.tRIWarningOptions.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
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
}

export default RiWarningScheduleController;
