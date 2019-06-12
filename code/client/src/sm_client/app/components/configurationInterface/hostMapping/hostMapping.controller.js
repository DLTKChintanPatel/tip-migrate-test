// LINT_TAG F9502046030A1A807A1CDA0420A68344467ED5635B4E08CCE0F770B08CE73D28
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';

class hostMappingController extends configurationInterface {
    constructor(hostMappingService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('hostMapping', dataService, configurationInterfacedomain, hostMappingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.hostMappingService = hostMappingService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.hostOrganization = '';
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.goBackToLogScreen();
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOrganizationId();
        });
        this.getOrganizationId();
    }

    getOrganizationId() {
        let uniqueOrganizations = new Set();
        this.domain.originalGridData.forEach(agent => {
            let options = {};
            if (agent.interfaceType.includes('TOQA')) {
                options = agent.interfaceOptions.oracleToQAOptionsData;
            } else {
                options = agent.interfaceOptions['TQAToOracleOptions.Data'];
            }
            uniqueOrganizations.add(options.OrganizationID);
        });
        if (uniqueOrganizations.size == 1) {
            uniqueOrganizations.forEach(org => {
                this.hostOrganization = org;
            });
        }
    }

    saveOrganizationId() {
        let paramList = this.domain.originalGridData.map(agent => {
            let agentOptionsString = agent.interfaceOptionsString;
            let agentOptionsJson = JSON.parse(agentOptionsString);
            if (agent.interfaceType.includes('TOQA')) {
                agentOptionsJson["TOracleToQAOptions.Data"].OrganizationID = this.hostOrganization;
            } else if (agent.interfaceType.includes('QATO')) {
                agentOptionsJson["TQAToOracleOptions.Data"].OrganizationID = this.hostOrganization;
            }
            return {
                "interfaceOptionsPk":     agent.interfaceOptionsPk,
                "interfaceOptionsString": JSON.stringify(agentOptionsJson)
            };
        });

        let keySet = new Set();
        paramList = paramList.filter(agent => {
            if (keySet.has(agent.interfaceOptionsPk)) {
                return false;
            } else {
                keySet.add(agent.interfaceOptionsPk);
                return true;
            }
        });

        let params = {
            "agentList":    paramList,
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "serviceType":  this.domain.originalGridDataFromInterface.mrpType
        };
        return this.dataService.updateHostOrganizationForAgents(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalGridData = data.agentInfoList;
                    this.goBackToLogScreen();
                }
            });
    }

    goBackToLogScreen() {
        this.domain.recordEdited = false;
        this.domain.hostOrganizationMapOpen = false;
        this.$state.go('app.configurationinterface.agentlog');
    }
}

export default hostMappingController;