// LINT_TAG 4AA9183FE02E3676AA7E0A965C7EF933ACA45C459D8D04DCB37895806C74F545
'use strict';
import InventoryMasterController from './../inventoryMaster.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    initGridStateStoring,
    getToolBarConfig,
    gridDoubleClick,
    gridGetSelectedRowsDataAll
} from './../../../grid/grid.controller';

import { setupConditionFormat, openConditionFormat, formatGridRows } from './../../../common/conditionFormat/conditionFormat.controller';
import moment from 'moment';
class InventoryMasterListController extends InventoryMasterController {
    constructor(inventoryMasterListService, dataService, $state, inventoryMasterDomain, inventoryMasterService, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('inventoryMasterList', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);

        let self = this;

        this.domain = inventoryMasterDomain;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inventoryMasterListService = inventoryMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        //  this.inventoryMasterListGridContainer = this.enums.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;
        this.inventoryMasterMassListGridContainer = this.enums.INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER;
        this.inventoryMasterMassListGenericName = this.enums.INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME;
        this.massAttachmentGrp = 0;
        this.doDeselection = false;

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.inventoryMasterListGridData ? this.domain.inventoryMasterListGridData.slice() : [],
            "paginate": false
        });
        this.inventoryMasterListGridConfig = this.getListGridConfig(this);

        this.autoLoad = ((this.domain.inventoryMasterListGridData && this.domain.inventoryMasterListGridData.length > 0)) ? false : true;
        this.queryArg = {
            "queryType":           'TCM',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.loadIMListGrid,
            "clearFunction":       this.clearQuery,
            "autoLoad":            this.autoLoad,
            "ctx":                 this,
            "addCol":              this.domain.addCol,
            "barCodeHandleMethod": this.barCodeHandleMethod
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $scope.$broadcast('PREP_QUERYBUILDER', self.queryArg);
        });

        $scope.$on('CONDITIONFORMAT_READY', (event, val) => {
            setupConditionFormat(self, this.enums.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER);
        });

        this.loadAttachmentSettings();
        this.getCurrentDate();
    }

    getCurrentDate() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    loadAttachmentSettings() {
        this.attachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.attachmentSettings );
    }

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            } else if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Inventory Item Number') {
                if (keyValuePair['INV']) {
                    this.valsrc['criteria-1'] = keyValuePair['INV'];
                }
            }
        }
    }

    loadIMListGrid(params, qsource) {
        const self = this;
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        params.containerOpened = this.domain.containerOpened;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.dataService.getTcmInventoryList(params)
            .then(data => {
                self.domain.isDataLoading = false;
                if (data.data.message && !this.isMessageTypeInfo(data.data.message, data.data.messageType, this.messageDialogBoxService)) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.inventoryMasterListGridData = data.data.inventoryRecords;
                    self.updateDateGridColumns(self);

                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.domain.inventoryMasterListGridData ? self.domain.inventoryMasterListGridData : [],
                        "paginate": false
                    });
                    if (self.domain.inventoryMasterListGridData.length) {
                        self.domain.currentIMIndex = 0;
                        self.domain.currentSelectedIM = self.domain.inventoryMasterListGridData[self.domain.currentIMIndex];
                        self.changeSelectedRow();
                    }
                }
            });
    }

    clearQuery() {
        this.domain.containerOpened = undefined;
    }

    updateDateGridColumns(self) {
        var datagrid = getGridInstance(this.inventoryMasterListGridContainer);
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (var j = 0; j < self.domain.inventoryMasterListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (self.domain.inventoryMasterListGridData[j][dateFields[k]]) {
                    self.domain.inventoryMasterListGridData[j][dateFields[k]] = new Date(self.domain.inventoryMasterListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.inventoryMasterListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedIM, false);

        this.updateQRImage(this.domain.currentSelectedIM);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inventoryMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        },
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inventoryMasterListGridContainer);

            if (this.domain.inventoryMasterListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedIM;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let inventoryMasterRowData = e.component.getSelectedRowsData(0)[0];
                    if (inventoryMasterRowData) {
                        this.domain.currentSelectedIM = inventoryMasterRowData;
                    }
                    this.domain.currentIMIndex = 0;
                }
                // else if (lastSelectedRow) {
                //     this.changeSelectedRow();
                // }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentInventoryMasterListGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.domain.currentInventoryMasterListGridResults = items;
                            self.domain.currentIMIndex = self.domain.currentInventoryMasterListGridResults.indexOf(self.domain.currentSelectedIM);
                        });
                }
                var selectAll = e.element.find(".dx-header-row").find(".dx-select-checkbox");
                selectAll.dxCheckBox("instance").option("onValueChanged", null);
                selectAll.click(function(x) {
                    x.preventDefault();
                    x.stopPropagation();

                    if (this.doDeselection)    {
                        e.component.deselectAll();
                        this.doDeselection = false;
                    } else {
                        var filtered = self.domain.inventoryMasterListGridData.filter(function(s) {
                            return !s.inventoryStatus || self.domain.statusListForChangeStatus.indexOf(s.inventoryStatus) > -1;
                        });

                        e.component.selectRows(filtered);
                        this.doDeselection = true;
                    }
                });
            }
        };
        gridConfig.onCellPrepared = (e) => {
            // if (e.rowType === "data" && e.column.command === 'select' ) {
            //     var instance = e.cellElement.find('.dx-select-checkbox').dxCheckBox("instance");
            //     instance.option("disabled", true);
            //     e.cellElement.off();
            // }
        };
        gridConfig.onSelectionChanged = (e) => {
            // let disabledKeys = e.currentSelectedRowKeys.filter(i => i.inventoryStatus && this.domain.statusListForChangeStatus.indexOf(i.inventoryStatus) == -1);
            // if (disabledKeys.length > 0)
            //     e.component.deselectRows(disabledKeys);return;
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inventoryMasterListGridContainer, self.inventoryMasterListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inventoryMasterListGridContainer, self.inventoryMasterListGenericName, self.gridConfigList, self.vari[0]);
            //Add conditional formatting icons
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": true,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function () {
                        openConditionFormat();
                    },
                    "onInitialized": function (e) {
                        self.getTcmImSetup(e);
                    },
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.$state.go('app.inventorymaster.inventory');
                } else {
                    self.domain.currentSelectedIM = e.data;
                    self.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults.indexOf(e.data);
                    self.changeSelectedRow();
                }
            }
        };
        gridConfig.onRowPrepared = (e) => this.formatRows(e);

        return gridConfig;
    }

    allowRequalification() {
        this.requalificationEnabled = this.domain.pwAdmin.limitChangeInventoryStatusOnly != "T" &&
                    this.domain.pwAdmin.allowInventoryRequalification == "T";
    }

    triggerRoomMinIncDec() {
        this.increaseRemRoomMins = !this.increaseRemRoomMins;
        this.decreaseRemRoomMins = !this.decreaseRemRoomMins;
    }

    resetMassUpdateData() {
        this.selectedRowsDataForMassUpdate = [];
        this.massAttachmentGrp = 0;
        this.newInvnStatus = "";
        this.massCommentsText = "";
        this.attachmentSettings.attachmentGrp = 0;
        this.allowRequalification();
        this.statusUpdateOnly = this.domain.pwAdmin.limitChangeInventoryStatusOnly == "T";
        this.massUpdateType = this.requalificationEnabled ? "requalification" : "update";
        this.allowShelfLifeExpEdit = this.domain.pwAdmin.allowEntryShelflifeExpdate == 'T';
        this.newShelfLifeExpirationDate = null;
        this.newShelfLifeWipExpirationDate = null;
        this.allowShelfLifeWipExpEdit = this.allowShelfLifeExpEdit;
        this.newRemainingRoomMinutes = null;
        this.remainingRoomMinutesUpdate = null;
        this.allowEditRemainingRoomMinutes = this.domain.pwAdmin.allowEntryRemRoomMins == 'T';
        this.showWarningMsgForRequalification = false;
        this.increaseRemRoomMins = false;
        this.decreaseRemRoomMins = true;
    }

    getInventoryMasterMassUpdateListGridConfig(self) {
        //Load default config from Grid Component
        let inventoryMasterMassUpdateListGridConfig = new GridController().getGridDefaultConfig();
        inventoryMasterMassUpdateListGridConfig.wordWrapEnabled = true;
        inventoryMasterMassUpdateListGridConfig['height'] = 400;
        inventoryMasterMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite'
        };
        inventoryMasterMassUpdateListGridConfig.columnAutoWidth = true;
        inventoryMasterMassUpdateListGridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        inventoryMasterMassUpdateListGridConfig['columns'] =  [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   self.vari[0].INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   self.vari[0].SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   self.vari[0].SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   self.vari[0].REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   self.vari[0].INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'reqLimitByPerformed',
                "caption":   self.vari[0].REQUALIFICATION_LIMIT_VS_PERFORMED
            }
        ];
        inventoryMasterMassUpdateListGridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' && e.data.disableRow) {
                e.rowElement.css('background', '#ababab');
            }
        };

        inventoryMasterMassUpdateListGridConfig['stateStoring'] = initGridStateStoring(this, this.inventoryMasterMassListGridContainer, this.inventoryMasterMassListGenericName);
        inventoryMasterMassUpdateListGridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inventoryMasterMassListGridContainer, self.inventoryMasterMassListGenericName, self.gridConfigList, self.vari[0]);
        };
        return inventoryMasterMassUpdateListGridConfig;
    }

    calculateLimitByPerformedRequalification(element) {
        let limitByPerform = '';
        if (!this.isNullOrEmptyZeroAsNotNull(element.requalificationLimit)) {
            limitByPerform = limitByPerform + element.requalificationLimit;
        }
        limitByPerform = limitByPerform + '/';
        if (!this.isNullOrEmptyZeroAsNotNull(element.requalificationPerformed)) {
            limitByPerform = limitByPerform + element.requalificationPerformed;
        }
        if (limitByPerform == '/' ) {
            limitByPerform = '';
        }
        return limitByPerform;
    }

    disableRowForMassUpdate(element) {
        if (this.isNullOrEmpty(element.requalificationLimit) || this.isNullOrEmpty(element.requalificationPerformed)) {
            return false;
        }
        return element.requalificationLimit <= element.requalificationPerformed;
    }

    processSelectedListForRequalification() {
        let self = this;
        this.selectedRowsDataForMassUpdate.forEach ((element) => {
            element.reqLimitByPerformed = self.calculateLimitByPerformedRequalification(element);
            element.disableRow = self.disableRowForMassUpdate(element);
            self.showWarningMsgForRequalification = self.showWarningMsgForRequalification | element.disableRow;
        });
        this.enabledSelectedRowsForMassReqalification = this.selectedRowsDataForMassUpdate.filter(row => !row.disableRow );
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        this.selectedRowsDataForMassUpdate = angular.copy(gridGetSelectedRowsDataAll(this.inventoryMasterListGridContainer));
        var self_ = this;
        //let invalidRecsSelected = this.selectedRowsDataForMassUpdate.filter(row => row.inventoryStatus);
        const allEqual = arr => arr.every(val => val.statusType === arr[0].statusType);
        let invalidRecsSelected = allEqual(this.selectedRowsDataForMassUpdate);
        if (invalidRecsSelected) {
            let outStatus = this.selectedRowsDataForMassUpdate.filter(row => row.statusType == "OUT");
            if (outStatus.length > 0) {
                this.domain.inventoryStatusListForChangeStatus = this.domain.allInventoryStatusListForChangeStatus;
            } else {
                this.domain.inventoryStatusListForChangeStatus = this.domain.statusListForChangeStatus;
            }
            if (this.selectedRowsDataForMassUpdate && this.selectedRowsDataForMassUpdate.length > 1) {
                this.processSelectedListForRequalification();
                this.inventoryMasterMassListGridConfig = this.getInventoryMasterMassUpdateListGridConfig(this);
                angular.element("#inventoryMassUpdateModal").modal("show");
            } else {
                this.messageDialogBoxService.show(this.vari[0].MULTIPLE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("MIXED_STATUS_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    attachmentSaveEvent(massAttachmentGrp) {
        this.massAttachmentGrp = massAttachmentGrp;
    }

    prepareWarningMessageForMassUpdateOrReq() {
        let warningMessage = this.massUpdateType == "update" ? "MASS_UPDATE_SAVE_WARNING" : "MASS_REQUALIFICATION_SAVE_WARNING";
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", this.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate.length
            : this.enabledSelectedRowsForMassReqalification.length);
        return warningMessage;
    }

    validateMassUpdateRequalificationInputData() {
        if (this.massUpdateType == "update") {
            return "";
        }
        if (!this.newShelfLifeExpirationDate) {
            return  this.vari[0].INVALID_NEW_SHELF_LIFE_EXPIRATION_DATE;
        } else if (this.newRemainingRoomMinutes == null && this.remainingRoomMinutesUpdate == null) {
            return this.vari[0].INVALID_NEW_REMAINING_ROOM_MINUTES_OR_UPDATE;
        }
        return "";
    }

    massUpdateClickOk() {
        let warningMessage = this.validateMassUpdateRequalificationInputData();
        if (warningMessage != "") {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        warningMessage = this.prepareWarningMessageForMassUpdateOrReq();
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "newInvnStatus":    this.newInvnStatus,
                    "massComments":     this.massCommentsText ? this.removeHeadAndBodyTagsFromHTML(this.massCommentsText) : "",
                    "inverntoryPkList": this.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate.map(row=> row.tcmInventoryPk)
                        : this.enabledSelectedRowsForMassReqalification.map(row=> row.tcmInventoryPk),
                    "businessUnit":                  this.userData.businessUnit,
                    "attachmentGroup":               this.massAttachmentGrp,
                    "newShelfLifeExpirationDate":    this.dateToFrmtDate(this.newShelfLifeExpirationDate),
                    "newShelfLifeWipExpirationDate": this.dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeWipExpirationDate),
                    "newRemainingRoomMinutes":       this.newRemainingRoomMinutes,
                    "remainingRoomMinutesUpdate":    this.remainingRoomMinutesUpdate ?
                        (this.increaseRemRoomMins ? this.remainingRoomMinutesUpdate : (-1 * this.remainingRoomMinutesUpdate))
                        : this.remainingRoomMinutesUpdate,
                    "massUpdateType": this.massUpdateType,
                    "commentUpdated": true
                };
                this.dataService.massUpdateInventoryList(params).then(data =>{
                    if (data.data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateGridData(data.data.updatedInfo);
                        angular.element("#inventoryMassUpdateModal").modal("hide");
                        this.messageDialogBoxService.show(this.getVariMessage(this.massUpdateType == "update" ? "MASS_UPDATE_HAS_BEEN_PERFORMED_SUCCESSFULLY" : "MASS_REQUALIFICATION_HAS_BEEN_PERFORMED_SUCCESSFULLY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    updateGridData(updatedInfo) {
        if (this.domain.currentInventoryMasterListGridResults && updatedInfo) {
            var self = this;
            updatedInfo.forEach(function(element) {
                let index = self.domain.currentInventoryMasterListGridResults.findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    self.domain.currentInventoryMasterListGridResults[index].inventoryStatus = element.inventoryStatus;
                    self.domain.currentInventoryMasterListGridResults[index].commentMtsn = element.commentMtsn;
                    self.domain.currentInventoryMasterListGridResults[index].attachmentGrp = element.attachmentGrp;
                    self.domain.currentInventoryMasterListGridResults[index].dateRevised = element.dateRevised;
                    self.domain.currentInventoryMasterListGridResults[index].revisedBy = element.revisedBy;
                    self.domain.currentInventoryMasterListGridResults[index].revision = element.revision;
                    self.domain.currentInventoryMasterListGridResults[index].shelfLifeExpirationDate = element.shelfLifeExpirationDate;
                    self.domain.currentInventoryMasterListGridResults[index].shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
                    self.domain.currentInventoryMasterListGridResults[index].remainingRoomMinutes = element.remainingRoomMinutes;
                    self.domain.currentInventoryMasterListGridResults[index].requalificationPerformed = element.requalificationPerformed;
                }

                index = self.domain.inventoryMasterListGridData.findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    self.domain.inventoryMasterListGridData[index].inventoryStatus = element.inventoryStatus;
                    self.domain.inventoryMasterListGridData[index].commentMtsn = element.commentMtsn;
                    self.domain.inventoryMasterListGridData[index].attachmentGrp = element.attachmentGrp;
                    self.domain.inventoryMasterListGridData[index].dateRevised = element.dateRevised;
                    self.domain.inventoryMasterListGridData[index].revisedBy = element.revisedBy;
                    self.domain.inventoryMasterListGridData[index].revision = element.revision;
                    if (self.domain.currentSelectedIM.tcmInventoryPk ==  self.domain.inventoryMasterListGridData[index].tcmInventoryPk) {
                        self.domain.currentSelectedIM = self.domain.inventoryMasterListGridData[index];
                    }
                    self.domain.inventoryMasterListGridData[index].shelfLifeExpirationDate = element.shelfLifeExpirationDate;
                    self.domain.inventoryMasterListGridData[index].shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
                    self.domain.inventoryMasterListGridData[index].remainingRoomMinutes = element.remainingRoomMinutes;
                    self.domain.inventoryMasterListGridData[index].requalificationPerformed = element.requalificationPerformed;
                }
            });
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.massCommentsText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.inventoryMasterListGridContainer);
        dataGrid.repaint();
    }

    formatRows(e) {
        let conditionalFormatMap = this.enums.CONDITIONAL_FORMAT.TCM_INVENTORY_MASTER;
        let getterMap = {};
        getterMap[conditionalFormatMap.partNumber.columnValue] = (data) => data.partNumber;
        getterMap[conditionalFormatMap.shelfLifeExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeExpirationDate);

        formatGridRows(e, this.formattingConditions, getterMap, conditionalFormatMap);
    }
}

export default InventoryMasterListController;
