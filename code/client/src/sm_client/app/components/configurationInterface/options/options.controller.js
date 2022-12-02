// LINT_TAG A0B08F0C54BE8B1A6C1F109944142ACE8EFFD868CDE826124D9CF8B21AE7F02E
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import lodash from 'lodash';
import GridController, { getGridInstance } from '../../grid/grid.controller';
import { openNotificationTemplateFindForm } from '../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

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
        this.outboundAgentOptionsData = {};
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridAgentWipOperationContainer = this.enums.GRID_AGENT_WIP_OPERATION_CONTAINER;
        this.sapVendorGridContainer = this.enums.GRID_AGENT_SAP_VENDOR_CONTAINER;
        this.activeDirectoryAgentDBMappingGridGenName = this.enums.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_GENERIC_NAME;
        this.activeDirectoryAgentDBMappingGridContainer = this.enums.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_CONTAITER;
        this.updateSendComplete = false;
        //this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            this.mutateCurrentBuRecord = $stateParams.currentBuRecord;
            this.currentBuRecord = angular.copy(this.mutateCurrentBuRecord);
            this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
            this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
            this.isOra = false;
            this.isDeltek = false;
            if (this.queryData) {
                switch (this.queryData.mrpType) {
                    case 'ORACLE':
                        this.inboundOptionsDataKey = 'TOracleToQAOptions.Data';
                        this.outboundOptionsDataKey = 'TQAToOracleOptions.Data';
                        this.isOra = true;
                        break;
                    case 'DELTEK':
                        this.inboundOptionsDataKey = 'TDeltekToQAOptions.Data';
                        this.outboundOptionsDataKey = 'TQAToDeltekOptions.Data';
                        this.isDeltek = true;
                        break;
                    case 'TIPQA':
                        this.inboundOptionsDataKey = 'THostToQAOptions.Data';
                        break;
                    case 'SAP':
                        this.inboundOptionsDataKey = 'TSAPOptions.Data';
                        break;
                    default:
                        break;
                }
                console.log(JSON.stringify(this.queryData));
            }
            if ((this.queryData) && (this.queryData.interfaceOptions)  && (this.queryData.interfaceOptions[this.inboundOptionsDataKey])) {
                this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
                if (this.queryData.mrpType == 'ORACLE') {
                    this.interfaceAgentOptionsData.SNAssignTransTypeList = this.interfaceAgentOptionsData.SNAssignTransTypeList || [];
                }
                if (this.queryData.mrpType == 'SAP') {
                    this.interfaceAgentOptionsData.commodityLanguage = this.interfaceAgentOptionsData.commodityLanguage || "E";
                    this.interfaceAgentOptionsData.itemMasterLanguage = this.interfaceAgentOptionsData.itemMasterLanguage || "E";
                    this.interfaceAgentOptionsData.allowablePersonnelType = this.interfaceAgentOptionsData.allowablePersonnelType || "P";
                }
            }
            if ((this.queryData) && (this.queryData.interfaceOptions)  && (this.queryData.interfaceOptions[this.outboundOptionsDataKey])) {
                this.outboundAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);
            }
            this.formatPropertiesForUI();
            if (this.queryData.mrpType == 'TIPQA' && this.queryData.agentType == 'Personnel') {
                this.populateActiveDirectoryDatabaseMapping();
                this.getActiveDirectoryAttributesList();
            }
        }
        $scope.$on('OPTIONS', function (event, data) {
            this.queryData = data;
        });
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
            this.outboundAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);
            this.currentBuRecord = angular.copy(this.mutateCurrentBuRecord);
            this.formatPropertiesForUI();
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOptionsData();
        });
        this.gridAgentWipOperationConfig = this.getGridAgentWipOperationConfig();
        this.sapVendorGridConfig = this.getSAPVendorGridConfig();
        this.activeDirectoryAgentDBMappingGridConfig = this.getActiveDirectoryPersonnelDataBaseMapGridConfig(this);
    }

    formatPropertiesForUI() {
        if (this.isOra) {
            if (this.interfaceAgentOptionsData.StartDate) {
                this.StartDateForOra =  new Date(this.interfaceAgentOptionsData.StartDate);
            } else {
                this.StartDateForOra = null;
            }
        }
        if (this.isDeltek) {
            if (this.interfaceAgentOptionsData.StartDate) {
                this.StartDateForDeltek =  new Date(this.interfaceAgentOptionsData.StartDate);
            } else {
                this.StartDateForDeltek = null;
            }
        }
    }

    formatPropertiesForAPI() {
        if (this.isOra) {
            if (this.StartDateForOra) {
                this.interfaceAgentOptionsData.StartDate =  this.dateToFrmtDate(this.StartDateForOra);
            } else {
                this.interfaceAgentOptionsData.StartDate = '';
            }
        }
        if (this.isDeltek) {
            if (this.StartDateForDeltek) {
                this.interfaceAgentOptionsData.StartDate = this.dateToFrmtDate(this.StartDateForDeltek);
            } else {
                this.interfaceAgentOptionsData.StartDate = '';
            }
        }
    }

    getGridAgentWipOperationConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.optionsService.getGridAgentWipOperationColumns(this.vari[0], this);
        gridConfig.height = 200;

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };
        gridConfig.onRowInserted = (e) => {
            e.data.RSTATUS = 'A';
            //@TODO need to find a better solution after release
            self.interfaceAgentOptionsData.SNAssignTransTypeList = e.component.getDataSource().items();
            self.domain.recordEdited = true;
        };
        gridConfig.onRowRemoved = (e) => {
            self.interfaceAgentOptionsData.SNAssignTransTypeList = e.component.getDataSource().items();
            self.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = (e) => {
            self.domain.recordEdited = true;
        };
        return gridConfig;
    }

    saveOptionsData() {
        if (this.queryData.agentType == 'Vendor' && this.queryData.mrpType == 'ORACLE') {
            return this.saveVendor();
        }
        // if (this.interfaceAgentOptionsData && this.interfaceAgentOptionsData.ActivateWoRouteEmail && this.interfaceAgentOptionsData.ActivateWoRouteEmail == "T" &&
        //  (this.interfaceAgentOptionsData.EmailTemplateWoRoute == null || this.interfaceAgentOptionsData.EmailTemplateWoRoute == undefined) ) {
        //     return this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_EMAIL_TEMPLATE_OR_DEACTIVATE_EMAIL_NOTIFICATION, this.enums.MESSAGE_DIALOG_BOX.OK);
        // }
        let agentOptionsString = this.queryData.interfaceOptionsString;
        let agentOptionsJson = {};
        if (agentOptionsString != null && agentOptionsString != undefined && agentOptionsString != "") {
            agentOptionsJson = JSON.parse(agentOptionsString);
        }

        let allowedSnColumns = [ 'InvOrg',
            'WIPOperation',
            'WIPTransType',
            'SNAssignOperation',
            'RSTATUS',
        ];

        let allowedSAPVendorColumns = [ "companyCode", "purchasingOrganization" ];
        this.formatPropertiesForAPI();
        if (!this.objectIsEmpty(this.interfaceAgentOptionsData) && this.queryData.mrpType == 'ORACLE' && this.interfaceAgentOptionsData.SNAssignTransTypeList) { //// ............
            this.interfaceAgentOptionsData.SNAssignTransTypeList = this.mapToAllowedColumns(this.interfaceAgentOptionsData.SNAssignTransTypeList, allowedSnColumns);
            agentOptionsJson[this.inboundOptionsDataKey] = this.interfaceAgentOptionsData;
        }

        if (!this.objectIsEmpty(this.interfaceAgentOptionsData)) {
            agentOptionsJson[this.inboundOptionsDataKey] = this.interfaceAgentOptionsData;
        }
        if (!this.objectIsEmpty(this.outboundAgentOptionsData)) {
            agentOptionsJson[this.outboundOptionsDataKey] = this.outboundAgentOptionsData;
        }
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":    this.queryData.agentStatusPk,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit,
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
                    let index = this.domain.originalGridData.findIndex(row => row.agentStatusPk == this.queryData.agentStatusPk);

                    if (index != -1) {
                        this.domain.originalGridData[index] = data.agentInfo;
                    }
                    if (!this.objectIsEmpty(this.queryData.interfaceOptions[this.inboundOptionsDataKey]) && !this.objectIsEmpty(data.agentInfo.interfaceOptions.oracleToQAOptionsData)) {
                        this.queryData.interfaceOptions[this.inboundOptionsDataKey].SNAssignTransTypeList = data.agentInfo.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList;
                    }

                    if (!this.objectIsEmpty(this.queryData.interfaceOptions[this.inboundOptionsDataKey]) && !this.objectIsEmpty(data.agentInfo.interfaceOptions[this.inboundOptionsDataKey])) {
                        this.queryData.interfaceOptions[this.inboundOptionsDataKey].vendorOrganizationList = data.agentInfo.interfaceOptions[this.inboundOptionsDataKey].vendorOrganizationList;
                    }

                    if (!this.objectIsEmpty(this.queryData.interfaceOptions.oracleToQAOptionsData) && !this.objectIsEmpty(data.agentInfo.interfaceOptions.oracleToQAOptionsData)) {
                        this.queryData.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList = data.agentInfo.interfaceOptions.oracleToQAOptionsData.SNAssignTransTypeList;
                    }
                    this.interfaceAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.inboundOptionsDataKey]);
                    this.outboundAgentOptionsData = angular.copy(this.queryData.interfaceOptions[this.outboundOptionsDataKey]);

                    this.domain.originalGridData.forEach((agent)=> {
                        if (agent.interfaceOptionsPk == this.queryData.interfaceOptionsPk) {
                            agent.interfaceOptions = this.queryData.interfaceOptions;
                            agent.interfaceOptionsString = this.queryData.interfaceOptionsString;
                        }
                    });

                    if (this.updateSendComplete) {
                        //this.domain.currentBuRecord.sendOnlyCompletedReceiver = 'T';
                        this.currentBuRecord.sendOnlyCompletedReceiver = 'T';
                        this.mutateCurrentBuRecord.sendOnlyCompletedReceiver = 'T';
                    }
                    this.formatPropertiesForUI();
                    if (this.queryData.mrpType == 'TIPQA' && this.queryData.agentType == 'Personnel') {
                        this.getActiveDirectoryAttributesList();
                    }
                }
            });
    }

    mapToAllowedColumns(list, allowedColumns) {
        list = list.map(row => {
            let newObj = {};
            allowedColumns.forEach(col => {
                newObj[col] = row[col];
            });
            return newObj;
        });
        return list;
    }

    saveVendor() {
        let params = {
            "updateVendorOptions":     true,
            "oraVendorSupplierOnly":   this.currentBuRecord.oraVendorSupplierOnly,
            "oraPurchaseSupplierOnly": this.currentBuRecord.oraPurchaseSupplierOnly,
            "oraDeleteSupplier":       this.currentBuRecord.oraDeleteSupplier,
            "currentBusinessUnit":     this.currentBuRecord.businessUnit,
            "businessUnit":            this.domain.originalGridDataFromInterface.businessUnit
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

    openNotificationTemplateFind() {
        openNotificationTemplateFindForm(this, 'INT_WO_ROUTE');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.interfaceAgentOptionsData.EmailTemplateWoRoute = template.description;
            this.valueChanged();
        }
    }

    showReceiverOutDeliverWarning() {
        this.updateSendComplete = false;
        this.origReceverOutTransactionOption = this.outboundAgentOptionsData.TransactionOption;
        if (this.currentBuRecord.sendOnlyCompletedReceiver == 'F') {
            this.warningMessage = this.getVariMessage('SEND_ONLY_COMPLETED_RECEIVER_WARNING').replace('%1%', this.vari[0].SEND_ONLY_COMPLETED_RECEIVER);
            angular.element("#warningMessYesNo").modal("show");
        }
    }

    clickWarningYes() {
        this.updateSendComplete = true;
        angular.element('#warningMessYesNo').modal('hide');
    }

    clickWarningNo() {
        this.updateSendComplete = false;
        this.outboundAgentOptionsData.TransactionOption = this.origReceverOutTransactionOption;
        this.domain.recordEdited = false;
        angular.element('#warningMessYesNo').modal('hide');
    }

    getSAPVendorGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.optionsService.getSAPVendorGridColumns(this.vari[0], this);
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly
        };

        gridConfig.onRowInserted = (e) => {
            self.domain.recordEdited = true;
            self.clearSAPVendorOptionFlags(self);
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = true;
        };
        gridConfig.onRowUpdated = (e) => {
            self.domain.recordEdited = true;
            self.clearSAPVendorOptionFlags(self);
        };
        gridConfig.onEditCanceled = (e) => {
            self.clearSAPVendorOptionFlags(self);
        };
        gridConfig.onInitNewRow = (e) => {
            self.sapVendorOptionAdd = true;
        };
        gridConfig.onEditingStart = (e) => {
            self.sapVendorOptionEdit = true;
            self.sapVendorOptionEditIndex = e.component.getRowIndexByKey(e.data);
        };
        return gridConfig;
    }

    validateSAPVendorOptionPurchasingOrg(params) {
        let self = params.rule.context;
        if (self.isNullOrEmptyString(params.data.purchasingOrganization)) {
            params.rule.message = self.vari[0].BLANK_PURCHASING_ORGANIZATION;
            return false;
        }
        return self.validateSAPVendorOptionRow(params, self);
    }

    validateSAPVendorOptionCompanyCode(params) {
        let self = params.rule.context;
        if (self.isNullOrEmptyString(params.data.companyCode)) {
            params.rule.message = self.vari[0].BLANK_COMPANY_CODE;
            return false;
        }
        return self.validateSAPVendorOptionRow(params, self);
    }

    validateSAPVendorOptionRow(params, self) {
        let dupIndex = -1;
        let currentGridList = self.interfaceAgentOptionsData.vendorOrganizationList;
        let hasVal = currentGridList.some((element) => {
            return element.purchasingOrganization == params.data.purchasingOrganization
                    && element.companyCode == params.data.companyCode;
        });
        if (self.sapVendorOptionEdit) {
            dupIndex = currentGridList.findIndex((element) => {
                return element.purchasingOrganization == params.data.purchasingOrganization
                    && element.companyCode == params.data.companyCode;
            });
        }
        if (hasVal && (self.sapVendorOptionAdd
            || (self.sapVendorOptionEdit && dupIndex != -1 && dupIndex != self.sapVendorOptionEditIndex))) {
            params.rule.message = self.vari[0].DUPLICATE_SAP_VENDOR_OPTION;
            return false;
        }
        return true;
    }

    clearSAPVendorOptionFlags(self) {
        self.sapVendorOptionAdd = false;
        self.sapVendorOptionEdit = false;
    }

    getActiveDirectoryPersonnelDataBaseMapGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.optionsService.getActiveDirectoryPersonnelDBMapGridColumns(self.vari[0], self, !self.screenIsViewOnly);
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.screenIsViewOnly
        };
        gridConfig.onRowUpdated = (e) => {
            self.domain.recordEdited = true;
        };
        gridConfig.onCellClick = (e) => {
            self.changeSelectedRow(e.data);
        };
        return gridConfig;
    }

    changeSelectedRow(currentSelectedRecord) {
        if (!currentSelectedRecord) {
            return;
        }
        let dataGrid = getGridInstance(this.activeDirectoryAgentDBMappingGridContainer);
        dataGrid.selectRows(currentSelectedRecord, false);
    }

    populateActiveDirectoryDatabaseMapping() {
        let params = {
            "businessUnit":                           this.userData.businessUnit,
            "agentName":                              "Personnel",
            "activeDirectoryAndDatabaseFieldMapList": this.interfaceAgentOptionsData.ActiveDirDatabaseFieldMapForPersonnel
        };
        this.optionsService.getStgTableColumnsAndActiveDirMapping(params).then((data) => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.interfaceAgentOptionsData.ActiveDirDatabaseFieldMapForPersonnel = data.data.activeDirectoryAndDatabaseFieldMapList;
            }
        });
    }

    testActiveDirectoryConnection() {
        const params = {
            "activeDirectoryConfigurationObj": this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj
        };

        this.optionsService.testActiveDirectoryConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getActiveDirectoryAttributesList() {
        const params = {
            "activeDirectoryConfigurationObj": this.interfaceAgentOptionsData.ActiveDirectoryConfigurationObj
        };

        this.optionsService.getActiveDirectoryAttributesList(params).then(data => {
            if (!data.data.message) {
                this.activeDirectoryAttributesList = data.data.activeDirectoryAttributesList;
            }
        });
    }

    keypressOnReceiptDate(e) {
        e.preventDefault();
    }

}

export default optionsController;
