// LINT_TAG 8191BC8F53463FB9A463E0ADB391DDABAD2307C079440525D27F939546FCC8C
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

class maintainenceController extends configurationInterface {
    constructor(maintainenceService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('maintainence', dataService, configurationInterfacedomain, maintainenceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.maintainenceService = maintainenceService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.maintainencedTypes = [ "", "Minutes", "Hours", 'Daily', 'Weekly', 'Monthly' ];
        this.daysList = [ "", "MON", "TUE", 'WED', 'THURS', 'FRI', 'SAT', 'SUN' ];
        this.monthList = [ 0, 1, 2, 3, 4, 5, 6, 7 ];
        this.queryData = {};
        this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
        }
        $scope.$on('maintainence', function (event, data) {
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

    maintainencedTypesShowhide(value) {
        console.log(this.queryData.maintainencedType);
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

export default maintainenceController;