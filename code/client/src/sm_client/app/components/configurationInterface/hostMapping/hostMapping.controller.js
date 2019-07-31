// LINT_TAG 2477DF14669F2756078CDE7A52104EB83303D2EC0798BC31F9B30BAEA15E4479
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import GridController from '../../grid/grid.controller';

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
        this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
        this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
        this.gridAgentOrganizationIdContainer = this.enums.GRID_AGENT_ORGANIZATION_ID_CONTAINER;
        this.gridAgentWarehouseIdContainer = this.enums.GRID_AGENT_WAREHOUSE_ID_CONTAINER;
        this.mrpType = '';
        if (this.domain.originalGridData && this.domain.originalGridData.length) {
            this.getMappingKeyForOptions(this.domain.originalGridData[0]);
        }
        this.getOrganizationId();
    }

    getMappingKeyForOptions(agent) {
        this.mrpType = agent.mrpType;
        switch (agent.mrpType) {
            case 'ORACLE':
                this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
                this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
                break;
            case 'DELTEK':
                this.inboundOptionsDataKey = 'TDeltekToQAOptions.Data';
                this.outboundOptionsDataKey = 'TQAToDeltekOptions.Data';
                break;
            default:
                break;
        }
    }

    getOrganizationId() {
        const agent = this.domain.originalGridData[0];
        let options = {};
        if (agent.interfaceOptions[this.inboundOptionsDataKey]) {
            options = agent.interfaceOptions[this.inboundOptionsDataKey];
        } else if (agent.interfaceOptions[this.outboundOptionsDataKey]) {
            options = agent.interfaceOptions[this.outboundOptionsDataKey];
        }
        this.hostOrganization = options.OrganizationID;
        this.NumberOfLeftMostCharacters = options.NumberOfLeftMostCharacters;
        this.WarehouseID = options.WarehouseID;
        this.CompanyID = options.CompanyID;
        if (agent.mrpType == 'DELTEK') {
            this.loadGridForDeltek(options);
        }
    }

    loadGridForDeltek() {
        this.hostOrganization = this.hostOrganization ? this.hostOrganization : '';
        this.WarehouseID = this.WarehouseID ? this.WarehouseID : '';
        this.organizationList = this.hostOrganization == '' ? [] : this.hostOrganization.split(';').map(org => {
            return {
                "organization": org,
            };
        });
        this.warehouseList = this.WarehouseID == '' ? [] : this.WarehouseID.split(';').map(warehouse => {
            return {
                "warehouse": warehouse,
            };
        });
        this.gridAgentOrganizationConfig = this.getGridAgentOrganizationConfig();
        this.gridAgentWarehouseConfig = this.getGridAgentWarehouseConfig();
    }

    setDataFromGridForDeltek() {
        this.hostOrganization = this.organizationList.map(row => row.organization).join(';');
        this.WarehouseID = this.warehouseList.map(row => row.warehouse).join(';');
    }

    setDataForOracle(agent) {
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
    }

    setDataForDeltek(agent) {
        this.setDataFromGridForDeltek();
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        let agentOption = {};
        if (agentOptionsJson[this.inboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.inboundOptionsDataKey];
        } else if (agentOptionsJson[this.outboundOptionsDataKey]) {
            agentOption = agentOptionsJson[this.outboundOptionsDataKey];
        }
        agentOption.OrganizationID = this.hostOrganization;
        agentOption.WarehouseID = this.WarehouseID;
        agentOption.CompanyID = this.CompanyID;
        agentOption.NumberOfLeftMostCharacters = this.NumberOfLeftMostCharacters;

        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    getGridAgentOrganizationConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [ { "dataField": 'organization', "caption": this.vari[0].ORGANIZATION_ID } ];
        gridConfig.height = 200;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    getGridAgentWarehouseConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [ {
            "dataField": 'warehouse',
            "caption":   this.vari[0].WAREHOUSE_ID
        } ];
        gridConfig.height = 200;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = () => {
            this.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    saveOrganizationId() {
        let paramList = this.domain.originalGridData.map(agent => {
            if (this.mrpType == 'ORACLE') {
                return this.setDataForOracle(agent);
            } else if (this.mrpType == 'DELTEK') {
                return this.setDataForDeltek(agent);
            }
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