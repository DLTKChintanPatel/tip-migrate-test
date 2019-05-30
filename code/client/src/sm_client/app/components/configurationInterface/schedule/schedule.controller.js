// LINT_TAG 4A40BEA37AB97BA15A53215FA89C183432B2E5CE5F41FAE8DCE426D460D4384C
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
        this.interfaceAgentOptionsData = {};
        this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
            if ((this.queryData) && (this.queryData.agentOptions) && (this.queryData.agentOptions.interfaceAgentOptionsData)) {
                this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
                this.setScheduleTime();
            }
        }
        $scope.$on('SCHEDULE', function (event, data) {
            this.queryData = data;
        });
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
            this.setScheduleTime();
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveScheduleData();
        });
    }

    setScheduleTime() {
        let hh = 0;
        let mm = 0;
        if (this.interfaceAgentOptionsData.ScheduleTime) {
            let timeList = this.interfaceAgentOptionsData.ScheduleTime.split(':');
            if (timeList.length == 2) {
                hh = Number.parseInt(timeList[0]);
                mm = Number.parseInt(timeList[1]);
                this.interfaceAgentOptionsData.ScheduleTime = new Date();
                this.interfaceAgentOptionsData.ScheduleTime.setHours(hh, mm, 0, 0);
            }
        }
        this.queryData.dateRevisedDate = new Date(this.queryData.dateRevised);
    }

    convertScheduleTimeToString() {
        if (!this.interfaceAgentOptionsData.ScheduleTime) return '';
        return "" + this.interfaceAgentOptionsData.ScheduleTime.getHours() + ':' + this.interfaceAgentOptionsData.ScheduleTime.getMinutes();
    }

    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson["TInterfaceAgentOptions.Data"] = angular.copy(this.interfaceAgentOptionsData);
        agentOptionsJson["TInterfaceAgentOptions.Data"].ScheduleTime = this.convertScheduleTimeToString();
        agentOptionsString = JSON.stringify(agentOptionsJson);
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
                    this.domain.recordEdited = false;
                    lodash.merge(this.queryData, data.agentInfo);
                    this.interfaceAgentOptionsData = angular.copy(this.queryData.agentOptions.interfaceAgentOptionsData);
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

    scheduledTypesShowhide(value) {
        console.log(this.agentOptions.ScheduleType);
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.interfaceServer = data.data.agentServers;
            } else {
                this.interfaceServer = [];
            }
            console.log(JSON.stringify(data.data.agentInfoList));
        });
    }
}

export default scheduleController;