// LINT_TAG 3BD6AD16AEB2C9057F23F5A04BC7C1C819114D54368D0E91E4A1A25B9B15B358
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDeleteRow,  gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmProcessCapabilityController extends SupplierMasterController {
    constructor(smProcessCapabilityService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('smProcessCapability', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.messageDialogBoxService = messageDialogBoxService;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smProcessCapabilityService = smProcessCapabilityService;
        this.smProcessCapabilityGridContainer = this.enums.PROCESS_CAPABILITY_GRID_CONTAINER;
        this.smProcessCapabilityGridGenericName = this.enums.PROCESS_CAPABILITY_GRID_GENERIC_NAME;
        this.processCodesSelectGridContainer = this.enums.PROCESS_CODES_SELECT_GRID_CONTAINER;
        this.processCodesSelectGridGenericName = this.enums.PROCESS_CODES_SELECT_GRID_GENERIC_NAME;
        this.smProcessCapabilityGridData = [];
        this.capabilityCodes = [];
        this.targetRow = null;

        let self = this;
        if (this.vari) {
            this.smProcessCapabilityGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smProcessCapabilityGridConfig = self.getListGridConfig(self.vari);
            });
        }
        if (!this.domain.accessMap.tsProcessCapability7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsProcessCapability7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsProcessCapability7");
        }
        this.isSmProcessViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmProcessViewOnly;
        this.loadCapabilityList();
        this.initAttachmentBars();
        this.activate();

        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();

        this.loadProcessCapabilities();

        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmProcessViewOnly = !self.userCanEdit;
                if ( self.isSmProcessViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadProcessCapabilities();
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            self.commentAttachSettings.attachmentGrp = 0;
            self.commentsText = '';
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmProcessViewOnly = !self.userCanEdit;
                if ( self.isSmProcessViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadProcessCapabilities();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveProcessCapability();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.cancelProcessCapability();
        });

        $scope.$on('tip:logout', () => {
            $log.info("tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    activate() {
        super.activate();
        this.applyMenuItemAccess();
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentAttachSettings ];
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smProcessCapabilityService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] = {
            "mode": 'cell'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'status') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.capabilityCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
            });
        };
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "status") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    self.selectCapabilityDescription(e.row.data, args.value);
                    self.dataModified();
                    e.component.selectRows(e.row.data, false);
                };
            }
        };
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridSelectRows(this.smProcessCapabilityGridContainer, e.key, false);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.gridInstance = getGridInstance(this.smProcessCapabilityGridContainer);
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedRowIndex = 0;
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            let doSave = false;
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, e.selectedRowsData[0]);
                if ((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
                    let dataGrid = getGridInstance(this.smProcessCapabilityGridContainer);
                    let hasEditData = dataGrid.hasEditData();
                    doSave = true;
                    gridSaveEditData(this.smProcessCapabilityGridContainer).then(() =>  {
                        self.targetRow = e.currentDeselectedRowKeys[0];
                        let promise = self.$q.resolve([]);
                        if (self.targetRow) {
                            promise = saveAttachmentBars(self.domain.allAttachmentBarSettings);
                        }
                        promise.then(() => {
                            self.targetRow = null;
                            self.selectedRowIndex = currentRow;
                            self.saveProcessCapability(true).then(() => {
                                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                                }
                                this.updateViews();
                            });
                        });
                    });
                }
            }
            if (!doSave) {
                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
                this.updateViews();
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smProcessCapabilityGridContainer, this.smProcessCapabilityGridGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smProcessCapabilityGridContainer, this.smProcessCapabilityGridGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    selectCapabilityDescription(rowData, newCapabilityCode) {
        for (var i = 0; i < this.capabilityCodes.length; i++) {
            var capabilityInfo = this.capabilityCodes[i];
            if (capabilityInfo.statusCode !== newCapabilityCode) {
                continue;
            }
            rowData.statusDescription = capabilityInfo.statusDesc;
            rowData.status = capabilityInfo.statusCode;
            break;
        }
    }

    loadProcessCapabilities() {
        let params = {
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "loginId":                  this.userData.loginId,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
        };
        let self = this;
        this.smProcessCapabilityService.loadProcessCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    //this.$state.go('error', { "data": data.message });
                    this.warningMessage = self.vari[0][data.message];
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smProcessCapabilityGridData = data.supplierProcessCapability;
                }
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    loadCapabilityList() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.supplierBusinessUnit
        };

        this.smProcessCapabilityService.getCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                this.capabilityCodes = data.capabilityCodes;
                this.capabilityCodes.sort((a, b) => (a.statusCode > b.statusCode) ? 1 : -1);
            });
    }

    saveProcessCapability(hideLoadPanel) {
        $log.info('saveTaskPlans');
        this.fillMemoText();
        let request = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "supplierNumber":      this.suppliermasterSelectedRow.supplier,
            "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "processCapabilities": this.smProcessCapabilityGridData
        };
        return this.smProcessCapabilityService.saveProcessCapability(request, hideLoadPanel)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                    if (data.messageType == 'INFO') {
                        if (data.success) { // Refresh grid datasource only if some thing changed
                            this.smProcessCapabilityGridData = data.supplierProcessCapabilities;
                        }
                        this.domain.dataEdited = false;
                    }
                } else {
                    if (data.success) { // Refresh grid datasource only if some thing changed
                        this.smProcessCapabilityGridData = data.supplierProcessCapabilities;
                    }
                    this.domain.dataEdited = false;
                }
            });
    }

    cancelProcessCapability() {
        this.$state.go(this.stateName, {}, { "reload": this.stateName });
    }

    updateCommentsText() {
        let row = this.getSelectedRow();
        if (row != null) {
            row.commentsRevised = true;
            row.commentsText = this.commentsText;
            this.dataModified();
        }
    }

    fillMemoText() {
        let row = this.getSelectedRow();
        if (row != null) {
            row.commentsText = this.commentsText;
        }
    }

    updateViews() {
        let row = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.commentAttachSettings.attachmentGrp = row.attachmentGrp;
            this.commentAttachSettings.businessUnit = row.businessUnit;
        }
    }

    updateMemoText(rowData) {
        let commentTextReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.processMtsn,
            "businessUnit": rowData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smProcessCapabilityService.getMemoText(commentTextReqDto)
                .then(data => {
                    this.commentsText = data.text;
                });
        } else {
            this.commentsText = '';
        }
    }

    dataModified() {
        this.domain.dataEdited = true;
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smProcessCapabilityGridContainer);
        return rows[0];
    }

    saveCommentAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.attachmentGrp = attachmentGrp;
            this.dataModified();
        }
    }

    openProcessCodeSelectGrid() {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm === 'T') {
            //Allow user to select from list
            this.processCodesSelectGridConfig = this.getProcessCodesSelectGridConfig();
            this.processCodes = [];
            this.smProcessCapabilityService.getProcessCodes()
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.processCodes = data.processCodesList;
                    }
                });
            angular.element('#ProcessCodesSelect').modal('show');
        } else {
            //Allow user to insert manually
            angular.element('#InsertProcessCode').modal('show');
        }
    }

    deleteProcessCapability() {
        let dataGrid = getGridInstance(this.smProcessCapabilityGridContainer);
        let rowData = dataGrid.getSelectedRowKeys();
        if (rowData) {
            let index = dataGrid.getRowIndexByKey(rowData[0]);
            this.smProcessCapabilityGridData.splice(index, 1);
            this.saveProcessCapability(true);
        }
    }

    clickDeleteModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteProcessCapability();
            } else {
                return;
            }
        });
    }

    getProcessCodesSelectGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smProcessCapabilityService.getProcessCodesSelectGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['paging'] = {
            "pageSize": 5
        };
        gridConfig['selection'] = {
            "mode": "multiple"
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.processCodesSelectGridContainer, this.processCodesSelectGridGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.processCodesSelectGridContainer, this.processCodesSelectGridGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    insertSingleProcessCode() {
        let processCapabilityObject = {
            "processCode":      this.newProcessCode.toUpperCase(),
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit
        };
        let rowData = [];
        rowData.push(processCapabilityObject);
        this.insertProcessCodes(rowData, true);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" || this.userData.menuAccessMap.SRtsProcessCapability7.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmProcessViewOnly = true;
        this.gridCanEdit = false;
        this.commentAttachSettings.isViewOnly = true;
    }

    insertProcessCodes(rowData, insertingSingle) {
        $log.info('insertTask');
        let selectedRows = null;
        if (insertingSingle) {
            selectedRows = rowData;
        } else {
            let dataGrid = getGridInstance(this.processCodesSelectGridContainer);
            selectedRows = dataGrid.getSelectedRowsData(0);
        }
        if (!selectedRows) {
            return;
        }
        let existingProcessCodes = this.smProcessCapabilityGridData.map(function (process) {
            return process.processCode;
        });
        let hasDuplicate = false;
        for (var i = 0; i < selectedRows.length; i++) {
            let processCapabilityObject = {
                "srPCodesPk":          0,
                "processCode":         selectedRows[i].processCode,
                "supplierNumber":      this.suppliermasterSelectedRow.supplier,
                "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                "addDate":             null,
                "status":              null,
                "statusDescription":   null,
                "loginId":             this.userData.loginId,
                "RStatus":             "A",
                "businessUnit":        this.userData.businessUnit,
                "processMtsn":         0,
                "attachmentGrp":       0,
                "origBusinessUnit":    selectedRows[i].businessUnit,
                "processDescription":  selectedRows[i].processDesc,
                "commentsText":        null,
                "commentsRevised":     false,
                "isAttachmentRevised": false,
                "processSpec":         selectedRows[i].processSpec,
                "processSRev":         selectedRows[i].processSRev,
                "processCategory":     selectedRows[i].processCategory,
                "processIntS":         selectedRows[i].processIntS,
                "processIntSRev":      selectedRows[i].processIntSRev
            };
            let isDuplicate = existingProcessCodes.some(function (item, idx) {
                return existingProcessCodes.indexOf(processCapabilityObject.processCode) != -1;
            });
            if (!isDuplicate) {
                this.smProcessCapabilityGridData.push(processCapabilityObject);
            } else {
                hasDuplicate = true;
            }
        }
        if (hasDuplicate) {
            this.warningMessage = this.vari[0].DUPLICATE_PROCESS_CODE_ERROR;
            angular.element('#warningMess').modal('show');
        }
        this.saveProcessCapabilityNew(true);
    }

    saveProcessCapabilityNew(hideLoadPanel) {
        $log.info('saveTaskPlans');
        this.fillMemoText();
        let request = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "supplierNumber":      this.suppliermasterSelectedRow.supplier,
            "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "processCapabilities": this.smProcessCapabilityGridData
        };
        return this.smProcessCapabilityService.saveProcessCapability(request, hideLoadPanel)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                        this.smProcessCapabilityGridData.pop();
                    } else {
                        this.warningMessage = this.vari[0][message];
                        this.smProcessCapabilityGridData.pop();
                    }
                    angular.element('#warningMess').modal('show');
                    if (data.messageType == 'INFO' && data.success) { // Refresh grid datasource only if some thing changed
                        this.smProcessCapabilityGridData = data.supplierProcessCapabilities;
                    }
                } else {
                    if (data.success) { // Refresh grid datasource only if some thing changed
                        this.smProcessCapabilityGridData = data.supplierProcessCapabilities;
                    }
                }
            });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            this.cancelProcessCapability();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateCommentsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isSmProcessViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsText',
            "readOnly": 'vm.isSmProcessViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SmProcessCapabilityController;
