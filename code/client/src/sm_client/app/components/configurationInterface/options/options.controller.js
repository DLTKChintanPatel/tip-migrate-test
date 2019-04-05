// LINT_TAG 5D2BECF2CB01FCD964D59E9DA3F9ABB1E8B92B15700DD77308A8AF7B5C6DCBC1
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
        if($stateParams) {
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