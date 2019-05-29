// LINT_TAG 600D8FC8754286132C4B81716DD06C0FF3A72B8F4F750B93C0BBC326365ED1BD
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';

class optionsController extends configurationInterface {
    constructor(optionsService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout) {
        super('options', dataService, configurationInterfacedomain, optionsService, $state, $stateParams, $q, $scope, $timeout);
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
                this.interfaceAgentOptionsData = this.queryData.interfaceOptions.oracleToQAOptionsData;
            }
        }
        $scope.$on('OPTIONS', function (event, data) {
            this.queryData = data;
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