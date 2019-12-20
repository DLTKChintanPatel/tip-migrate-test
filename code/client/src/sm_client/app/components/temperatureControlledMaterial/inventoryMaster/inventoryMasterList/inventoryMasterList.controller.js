// LINT_TAG 6DADA9C3AFB8DEA88FE62875C5D639176815F2664DCAFF298405A97C108CA6AB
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

import { setupConditionFormat, openConditionFormat } from './../../../common/conditionFormat/conditionFormat.controller';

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
        this.inventoryMasterListGridContainer = this.enums.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;
        this.massAttachmentGrp = 0;
        this.firstLoad = true;
        this.doDeselection = false;

        $scope.$on('INVENTORY_MASTER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.inventoryMasterListGridData ? this.domain.inventoryMasterListGridData.slice() : [],
            "paginate": false
        });
        this.inventoryMasterListGridConfig = this.getListGridConfig(this);

        this.queryArg = {
            "queryType":           'TCM',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.loadIMListGrid,
            "autoLoad":            false,
            "ctx":                 this,
            "addCol":              this.domain.addCol,
            "barCodeHandleMethod": this.barCodeHandleMethod
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $scope.$broadcast('PREP_QUERYBUILDER', self.queryArg);
        });

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, "SN");
        });

        this.loadAttachmentSettings();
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

        this.dataService.getTcmInventoryList(params)
            .then(data => {
                self.domain.isDataLoading = false;
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.firstLoad = true;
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
        this.domain.currentSelectedIM.shelfLifeExpirationDate = new Date(this.domain.currentSelectedIM.shelfLifeExpirationDate);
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

            if (this.domain.inventoryMasterListGridData.length > 0 && this.firstLoad) {
                this.firstLoad = false;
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
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentInventoryMasterListGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.domain.currentInventoryMasterListGridResults = items;
                            self.domain.currentIMIndex = 0;
                            if (self.domain.currentInventoryMasterListGridResults.length > 0) {
                                self.domain.currentSelectedIM =
                                    self.domain.currentInventoryMasterListGridResults[self.domain.currentIMIndex];
                            }
                            self.changeSelectedRow();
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
            if (e.rowType === "data" && e.column.command === 'select' && e.data.inventoryStatus && this.domain.statusListForChangeStatus.indexOf(e.data.inventoryStatus) == -1) {
                var instance = e.cellElement.find('.dx-select-checkbox').dxCheckBox("instance");
                instance.option("disabled", true);
                e.cellElement.off();
            }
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
                        self.getPwAdmin(e);
                    },
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                self.$state.go('app.inventorymaster.inventory');
            } else {
                self.domain.currentSelectedIM = e.data;
                self.domain.currentIMIndex = this.domain.inventoryMasterListGridData.indexOf(e.data);
                self.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    resetMassUpdateData() {
        this.selectedRowsDataForMassUpdate = [];
        this.massAttachmentGrp = 0;
        this.newInvnStatus = "";
        this.massCommentsText = "";
        this.attachmentSettings.attachmentGrp = 0;
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        this.selectedRowsDataForMassUpdate = angular.copy(gridGetSelectedRowsDataAll(this.inventoryMasterListGridContainer));
        var self_ = this;
        let invalidRecsSelected = this.selectedRowsDataForMassUpdate.filter(row => row.inventoryStatus && self_.domain.statusListForChangeStatus.indexOf(row.inventoryStatus) == -1 );
        if (invalidRecsSelected.length == 0) {
            if (this.selectedRowsDataForMassUpdate && this.selectedRowsDataForMassUpdate.length > 1) {
                angular.element("#inventoryMassUpdateModal").modal("show");
            } else {
                this.messageDialogBoxService.show(this.vari[0].MULTIPLE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    attachmentSaveEvent(massAttachmentGrp) {
        this.massAttachmentGrp = massAttachmentGrp;
    }

    massUpdateClickOk() {
        if (this.newInvnStatus) {
            let params = {
                "newInvnStatus":    this.newInvnStatus,
                "massComments":     this.massCommentsText ? this.removeHeadAndBodyTagsFromHTML(this.massCommentsText) : "",
                "inverntoryPkList": this.selectedRowsDataForMassUpdate.map(row=> row.tcmInventoryPk),
                "businessUnit":     this.userData.businessUnit,
                "attachmentGroup":  this.massAttachmentGrp
            };
            this.dataService.massUpdateInventoryList(params).then(data =>{
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateGridData(data.data.updatedInfo);
                    angular.element("#inventoryMassUpdateModal").modal("hide");
                    this.messageDialogBoxService.show(this.getVariMessage("MASS_UPDATE_HAS_BEEN_PERFORMED_SUCCESSFULLY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_AN_INVENTORY_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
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
}

export default InventoryMasterListController;
