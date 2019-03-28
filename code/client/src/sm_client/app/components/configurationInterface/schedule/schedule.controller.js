// LINT_TAG FA6A0463C8AFB9DDDBF7700C8D814E4B8AC854837CA87EF1D3C61D65FED720F5
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

class scheduleController extends configurationInterface {
    constructor(scheduleService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout) {
        super('schedule', dataService, configurationInterfacedomain, scheduleService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.scheduleService = scheduleService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.scheduledTypes = ["", "Minutes", "Hours", "Daily", "Weekly", "Monthly"];
        this.daysList = ["", "MON", "TUE", "WED", "THURS", "FRI", "SAT", "SUN"];
        this.monthList = [0, 1, 2, 3, 4, 5, 6, 7];
        this.loggingLevel = ["Errors", "Warnings", "Detailed", "Debugging"];
        this.queryData = {};
        this.interfaceAgentOptionsData = {};
        this.getActiveRecords();
        if($stateParams) {
            this.queryData = $stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
            if ((this.queryData) && (this.queryData.interfaceAgentOptionsData)) {
                this.interfaceAgentOptionsData = this.queryData.agentOptions.interfaceAgentOptionsData;
            }
        }
        $scope.$on('SCHEDULE', function (event, data) {
            this.queryData = data;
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
        this.queryData.loginId = rows[0].loginId;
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