// LINT_TAG 3609DC5063D401070ADA945921E7319728FA23E06E3AEB813EE648756A3EEB02
// LINT_TAG BFA8A3EBEBA1271AC729F525AE4F563F65787F3C22EE99D4FB49F4CF10075DE5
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
        this.transactionOwner = null;
        this.outboundTransactionHelpMsg = this.getVariMessage("SPECIFY_USER_ID_WITH_DEFAULT").replace("%1%", "'-1'");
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
            case 'SAP':
                this.inboundOptionsDataKey = 'TSAPOptions.Data';
                break;
            default:
                break;
        }
    }

    getOrganizationId() {
        const agent = this.domain.originalGridData[0];
        let outboundAgents = this.domain.originalGridData.filter(agentItem => agentItem.interfaceType.includes('QATO'));
        const outboundAgent = outboundAgents[0];
        let options = this.getInterfaceOptions(agent, false);
        let outboundOptions = this.getInterfaceOptions(outboundAgent, true);

        this.hostOrganization = options.OrganizationID;
        this.NLCharsForOrgFilter = options.NLCharsForOrgFilter;
        this.WarehouseID = options.WarehouseID;
        this.CompanyID = options.CompanyID;
        this.organizations = options.Organizations;
        this.warehouses = options.Warehouses;
        this.masterOrganizationCode = options.MasterItemOrganization;
        this.plantCodes = options.plantCodes;
        this.transactionOwner = outboundOptions.TransactionOwner;
        if (agent.mrpType == 'DELTEK') {
            this.loadGridForDeltek(options);
        }
    }

    getInterfaceOptions(agent, isOutboundOnly) {
        let options = {};
        if (agent.interfaceOptions[this.inboundOptionsDataKey] && !isOutboundOnly) {
            options = agent.interfaceOptions[this.inboundOptionsDataKey];
        } else if (agent.interfaceOptions[this.outboundOptionsDataKey]) {
            options = agent.interfaceOptions[this.outboundOptionsDataKey];
        }
        return options;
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
            agentOptionsJson["TOracleToQAOptions.Data"].MasterItemOrganization = this.masterOrganizationCode;
        } else if (agent.interfaceType.includes('QATO')) {
            agentOptionsJson["TQAToOracleOptions.Data"].OrganizationID = this.hostOrganization;
            agentOptionsJson["TQAToOracleOptions.Data"].TransactionOwner = this.transactionOwner;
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

    setDataForSAP(agent) {
        let agentOptionsString = agent.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson["TSAPOptions.Data"].plantCodes = this.plantCodes;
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
            switch (this.mrpType) {
                case 'ORACLE':
                    return this.setDataForOracle(agent);
                case 'DELTEK':
                    return this.setDataForDeltek(agent);
                case 'SAP':
                    return this.setDataForSAP(agent);
                default:
                    break;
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
