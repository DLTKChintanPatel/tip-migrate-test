// LINT_TAG 73092821A0C53E705BD533F159C1D1322E82A7604CA7F5DDD2F1AF655D15A35
// LINT_TAG 203BFF54652E111E53B8E7F65CD8B64C0CEEC2A61A7E38E1134589CD7FB8CA45
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import GridController from '../../grid/grid.controller';
import { cloneDeep } from "lodash";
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

        this.deltekWebServiceConfigObject = {
            WebServiceURL: "",
            WSTokenUsername: "",
            WSTokenPassword: "",
            DeltekSystem: "",
            DefaultPIDForAutoRI: "",
            configEdited: false,
            handleConfigurationChanged: () => {
                this.deltekWebServiceConfigObject.configEdited = true;
            }
        };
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
        this.NLCharsForOrgFilter = options.NLCharsForOrgFilter;
        this.WarehouseID = options.WarehouseID;
        this.CompanyID = options.CompanyID;
        this.organizations = options.Organizations;
        this.warehouses = options.Warehouses;
        if (agent.mrpType == 'DELTEK') {
            this.loadGridForDeltek(options);
        }
    }

    loadGridForDeltek() {
        this.organizations = this.organizations ? this.organizations : [];
        this.warehouses = this.warehouses ? this.warehouses : [];
        this.organizationList = cloneDeep(this.organizations.filter(row => row.RSTATUS != 'I'));
        this.warehouseList = cloneDeep(this.warehouses.filter(row => row.RSTATUS != 'I'));
        this.gridAgentOrganizationConfig = this.getGridAgentOrganizationConfig();
        this.gridAgentWarehouseConfig = this.getGridAgentWarehouseConfig();
    }

    setDataFromGridForDeltek() {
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
        agentOption.Organizations = this.organizationList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Organizations.push(...this.organizations.filter(row => row.RSTATUS == 'I'));
        agentOption.Warehouses = this.warehouseList.map(row => {
            return {
                "FilterField": row.FilterField,
                "RSTATUS":     'A',
            };
        });
        agentOption.Warehouses.push(...this.warehouses.filter(row => row.RSTATUS == 'I'));
        agentOption.CompanyID = this.CompanyID;
        agentOption.NLCharsForOrgFilter = this.NLCharsForOrgFilter;

        return {
            "interfaceOptionsPk":     agent.interfaceOptionsPk,
            "interfaceOptionsString": JSON.stringify(agentOptionsJson)
        };
    }

    getGridAgentOrganizationConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [ { "dataField": 'FilterField', "caption": this.vari[0].ORGANIZATION_ID } ];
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
            "dataField": 'FilterField',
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

    testDeltekWebService() {
        console.log("Deltech Webservice: ", this.deltekWebServiceConfigObject);
        angular.element("#deltechServiceWarningModal").modal("show");
    }
}

export default hostMappingController;
