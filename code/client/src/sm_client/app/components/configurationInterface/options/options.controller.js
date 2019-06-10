// LINT_TAG 2C3DC52FC63173C79F01F38F9D9EE4423E61B2AD9E8FFD10A8445B14752FA3F
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';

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
        this.gridAgentWipOperationContainer = this.enums.GRID_AGENT_WIP_OPERATION_CONTAINER;
        //this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            this.mutateCurrentBuRecord = $stateParams.currentBuRecord;
            this.currentBuRecord = angular.copy(this.mutateCurrentBuRecord);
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
            this.currentBuRecord = angular.copy(this.mutateCurrentBuRecord);
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOptionsData();
        });
        this.gridAgentWipOperationConfig = this.getGridAgentWipOperationConfig();
    }

    getGridAgentWipOperationConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.optionsService.getGridAgentWipOperationColumns(this.vari[0], this);
        gridConfig.height = 200;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = (e) => {
            e.data.RSTATUS = 'A';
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

    saveOptionsData() {
        if (this.queryData.agentType == 'Vendor') {
            return this.saveVendor();
        }
        let agentOptionsString = this.queryData.interfaceOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        let allowedSnColumns = [ 'InvOrg',
            'WIPOperation',
            'WIPTransType',
            'SNAssignOperation',
            'RSTATUS',
        ];
        this.interfaceAgentOptionsData.SNAssignTransTypeList = this.interfaceAgentOptionsData.SNAssignTransTypeList.map(row => {
            let newObj = {};
            allowedSnColumns.forEach(col => {
                newObj[col] = row[col];
            });
            return newObj;
        });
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
                    this.queryData.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList = data.agentInfo.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList;
                    this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions.oracleToQAOptionsData);
                }
            });
    }

    saveVendor() {
        let params = {
            "updateVendorOptions":     true,
            "oraVendorSupplierOnly":   this.currentBuRecord.oraVendorSupplierOnly,
            "oraPurchaseSupplierOnly": this.currentBuRecord.oraPurchaseSupplierOnly,
            "oraDeleteSupplier":       this.currentBuRecord.oraDeleteSupplier,
            "currentBusinessUnit":     this.currentBuRecord.businessUnit,
            "businessUnit":            this.userData.businessUnit
        };
        return this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    lodash.merge(this.mutateCurrentBuRecord, data.currentBusinsessUnit);
                    this.currentBuRecord = angular.copy(this.mutateCurrentBuRecord);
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