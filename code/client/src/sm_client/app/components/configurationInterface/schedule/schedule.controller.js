// LINT_TAG EDAE0AA4817CC945D991BACCD06C1FD31F1436218490F558002ADF51FFB2F6E1
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import lodash from 'lodash';

class scheduleController extends configurationInterface {
    constructor(scheduleService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('schedule', dataService, configurationInterfacedomain, scheduleService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.scheduleService = scheduleService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.queryData = {};
        this.agentServer = '';
        this.interfaceAgentOptionsData = {};
        this.clonedInterfaceAgentOptionsData = {};
        this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            if (this.queryData != null) {
                this.agentServer = this.queryData.agentServer;
                let agentName = this.queryData.agentType == "Contract" ? "Project" : this.queryData.agentType;
                this.queryData.agentType = agentName;
            }
            // console.log(JSON.stringify(this.queryData));
            if ((this.queryData) && (this.queryData.agentOptions) && (this.queryData.agentOptions.interfaceAgentOptionsData)) {
                this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
                this.clonedInterfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
                if (this.interfaceAgentOptionsData && !this.interfaceAgentOptionsData.NoOfDaysToPurgeLog) {
                    this.interfaceAgentOptionsData.NoOfDaysToPurgeLog = 90;
                }
                this.setScheduleTime();
            }
        }
        $scope.$on('SCHEDULE', function (event, data) {
            this.queryData = data;
        });
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.queryData.agentServer = angular.copy(this.agentServer);
            this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
            this.setScheduleTime();
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('AGENT_STATUS_CHANGED', () => {
            this.refreshDataFields();
        });
    }
    hourMinuteTimeValidation() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }
    scheduleTypeChange() {
        if (this.interfaceAgentOptionsData.ScheduleType) {
            if ( this.interfaceAgentOptionsData.ScheduleType == this.clonedInterfaceAgentOptionsData.ScheduleType ) {
                this.setScheduleTime();
            } else {
                if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                    this.ScheduleDay = '';
                    this.ScheduleTime = null;
                    this.ScheduleDate = 1;
                    this.defaultIntervalTime = this.getDefaultIntervalTime(this.interfaceAgentOptionsData.ScheduleType);
                    this.ScheduleIntervalNumber = this.defaultIntervalTime;
                }  else if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                    this.ScheduleDay = this.daysList[1];
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                    this.ScheduleDate = this.monthList[0];
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            }
        }

        this.valueChanged();
    }

    setScheduleTime() {
        if (this.interfaceAgentOptionsData.ScheduleInterval != '' && this.interfaceAgentOptionsData.ScheduleInterval != "undefined") {
            let timeList = this.interfaceAgentOptionsData.ScheduleInterval.split(':');
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                if (timeList.length > 1) {
                    this.convertStringToTime(timeList.slice(0));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 1];
                i++;
                if (timeList.length >= 3) {
                    this.convertStringToTime(timeList.slice(1));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDay = '';
                this.ScheduleDate = Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 1;
                i++;
                if (timeList.length >= 3) {
                    this.convertStringToTime(timeList.slice(1));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = Number.parseInt(this.interfaceAgentOptionsData.ScheduleInterval);
                this.defaultIntervalTime = this.getDefaultIntervalTime(this.interfaceAgentOptionsData.ScheduleType);
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        } else if (this.interfaceAgentOptionsData.ScheduleType) {
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.defaultIntervalTime = this.getDefaultIntervalTime(this.interfaceAgentOptionsData.ScheduleType);
                this.ScheduleIntervalNumber = this.defaultIntervalTime;
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                this.ScheduleDay = this.daysList[1];
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                this.ScheduleDate = this.monthList[0];
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            }
        }
    }

    validateScheduleTime() {
        if (this.interfaceAgentOptionsData.ScheduleType) {
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                if (!this.ScheduleDay) {
                    this.ScheduleDay = this.daysList[1];
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                this.ScheduleDay = '';
                if (!this.ScheduleDate) {
                    this.ScheduleDay = 1;
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber && this.ScheduleIntervalNumber > 0 ?
                    this.ScheduleIntervalNumber : this.getDefaultIntervalTime(this.interfaceAgentOptionsData.ScheduleType);
            }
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
        let agentOptionsString = this.queryData.agentOptionsString;
        if (agentOptionsString && this.interfaceAgentOptionsData) {
            this.validateLoginIdHasEmail(this.interfaceAgentOptionsData.AdminLoginId).then(validationResponse => {
                if (validationResponse) {
                    let agentOptionsJson = JSON.parse(agentOptionsString);
                    agentOptionsJson["TInterfaceAgentOptions.Data"] = angular.copy(this.interfaceAgentOptionsData);
                    this.validateScheduleTime();
                    agentOptionsJson["TInterfaceAgentOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
                    agentOptionsString = JSON.stringify(agentOptionsJson);
                    let params = {
                        "agentStatusPk":  this.queryData.agentStatusPk,
                        "businessUnit":   this.domain.originalGridDataFromInterface.businessUnit,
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
                                lodash.merge(this.queryData, data.agentInfo);
                                this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
                                this.setScheduleTime();
                                this.getResults();
                            }
                        });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("ADMIN_LOGIN_HAS_NO_EMAIL"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#AdminLoginId').focus();
                    });
                }
            });
        }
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

    scheduledTypesShowhide(value) {
        console.log(this.interfaceAgentOptionsData.ScheduleType);
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.interfaceServer = data.data.agentServers;
                this.interfaceServer.sort();
            } else {
                this.interfaceServer = [];
            }
            console.log(JSON.stringify(data.data.agentInfoList));
        });
    }

    refreshDataFields() {
        let params = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.domain.originalGridDataFromInterface.businessUnit
        };
        let self = this;
        this.dataService.getAgentInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    lodash.merge(this.queryData, data.agentInfoList[0]);
                    this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
                    self.domain.originalGridData = self.domain.originalGridData.map ((agentInfo) => {
                        if (agentInfo.agentPk == this.queryData.agentPk && agentInfo.agentStatusPk == this.queryData.agentStatusPk
                                && agentInfo.agentOptionsPk == this.queryData.agentOptionsPk) {
                            return this.queryData;
                        } else {
                            return agentInfo;
                        }
                    });
                }
            });
    }

    hideLastRecordDate(interfaceType) {
        if (interfaceType == 'QATOORACLE' || interfaceType == 'QATODELTEK') {
            return true;
        }
        return false;
    }

    getDefaultIntervalTime() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes') {
            return 60;
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            return 1;
        }
        return null;
    }

    validateLoginIdHasEmail(adminLoginId) {
        if (this.isNullOrEmptyString(adminLoginId)) {
            return Promise.resolve(false);
        } else {
            let params = {
                "loginId":      adminLoginId,
                "businessUnit": this.userData.businessUnit
            };
            return this.scheduleService.getLoginIdList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    if (!data.loginIdList || data.loginIdList.length == 0) {
                        return false;
                    } else {
                        return !this.isNullOrEmptyString(data.loginIdList[0].email);
                    }
                }
            });
        }
    }
}

export default scheduleController;
