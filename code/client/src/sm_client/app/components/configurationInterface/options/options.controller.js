// LINT_TAG D55C35AA2B5A841F854693056AC1464CBAE1C5805B6E240EE77669991D0F6212
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import lodash from 'lodash';

class optionsController extends configurationInterface {
    constructor(optionsService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, configurationInterfacedomain, optionsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.optionsService = optionsService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = {};
        this.interfaceAgentOptionsData = {};
        //this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
            if ((this.queryData) && (this.queryData.interfaceOptions)  && (this.queryData.interfaceOptions.oracleToQAOptionsData)) {
                this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions.oracleToQAOptionsData);
            }
        }
        $scope.$on('OPTIONS', function (event, data) {
            this.queryData = data;
        });
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions.oracleToQAOptionsData);
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOptionsData();
        });
    }

    saveOptionsData() {
        let agentOptionsString = this.queryData.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson["TOracleToQAOptions.Data"] = this.interfaceAgentOptionsData;
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":    this.queryData.agentStatusPk,
            "businessUnit":     this.userData.businessUnit,
            "interfaceOptions": agentOptionsString,
            "updateSchedule":   false,
            "updateOptions":    true
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    lodash.merge(this.queryData, data.agentInfo);
                    this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions.oracleToQAOptionsData);
                }
            });
    }

    getActiveRecords() {
        this.getServerInfo();
    }

    optionsdTypesShowhide(value) {
        console.log(this.agentOptions.optionsType);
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

export default optionsController;