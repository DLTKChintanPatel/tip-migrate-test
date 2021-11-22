// LINT_TAG D846C7F2BA851AB2BBBB6E3F9238926C9855F58A5F4B91004D1A60BAA4930289
'use strict';

import GTMasterController from "../gtMaster.controller";
import GridController, {
    getAllSortOptions,
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from "../../../grid/grid.controller";
import { openStockRoomLocFindForm } from "../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller";

class GTMasterStockRoomLocationController extends GTMasterController {
    constructor(gtMasterStockRoomLocationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterStockRoomLocationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.dataService = dataService;
        this.stockRoomLocationService = gtMasterStockRoomLocationService;
        this.domain = gtmasterdomain;

        this.assetToStockRoomLocationGridContainer = this.enums.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_CONTAINER;
        this.assetToStockRoomLocationGridGenericName = this.enums.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_GENERIC_NAMER;
        this.gtAssetToStockRoomLocationGridData = [];
        this.assetToStockRoomLocationGridConfig = this.getAssetToStockRoomLocationGridConfig(this);
        this.gridCanEdit = !this.domain.viewOnly;
        let self = this;
        this.gridSettings = {};
        this.originalGridData = [];

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveGtMaster();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.loadData();
        });

        $scope.$on('NEW_RECORD', function () {
            self.loadData();
        });

        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.updateStockRoomLocationRelationValue();
        });
        this.firstLoad = true;
        this.loadData();
    }

    useAssetToStockLocRelCheckBoxClick() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.domain.recordIsEdited();
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    updateStockRoomLocationRelationValue() {
        if (this.domain.gtMaster.gtMasterExt)  {
            this.useAssetStockLocRel = this.domain.gtMaster.gtMasterExt.useAssetStockLocRel;
        } else {
            this.useAssetStockLocRel = 'F';
        }
    }

    loadData() {
        this.domain.gtMaster = angular.copy(this.domain.currentSelectedRecord);
        this.updateStockRoomLocationRelationValue();
        this.getAssetToStockRoomLocationRelList();
    }

    initiateGrid() {
        if (!this.originalGridData) {
            this.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
        this.gtAssetToStockRoomLocationGridData = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.assetToStockRoomLocationGridContainer );
        dataGrid.selectRows(this.currentStockLocationSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.currentStockLocationSelectedRecord);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(this.currentStockLocationSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.gtAssetToStockRoomLocationGridData.length > 0) {
                this.currentRecordIndex = 0;
                this.currentStockLocationSelectedRecord = this.gtAssetToStockRoomLocationGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.assetToStockRoomLocationGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getAssetToStockRoomLocationRelList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            let params = {
                "toolNum":      this.domain.currentSelectedRecord.toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.getAssetToStockRoomLocationRelList(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element( '#gtMasterStockRoomLocationWarningModal' ).modal( 'show' );
                    } else {
                        this.originalGridData = data.assetToStockRoomLocationList;
                        this.initiateGrid();
                    }
                });
        } else {
            this.gtAssetToStockRoomLocationGridData = [];
        }
    }

    saveGtMaster() {
        if (!this.domain.gtMaster.gtMasterExt)  {
            this.domain.gtMaster.gtMasterExt = {};
        }
        this.domain.gtMaster.gtMasterExt.useAssetStockLocRel = this.useAssetStockLocRel;
        this.saveGtMasterDataToDb();
    }

    openStockRoomLocationFindForm(index, isMultiSelect) {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        this.isMultiSelect = isMultiSelect;
        if (!isMultiSelect) {
            let datagrid = getGridInstance(this.assetToStockRoomLocationGridContainer);
            this.stockRoomLocationGridKey = datagrid.getKeyByRowIndex(index);
        }
        openStockRoomLocFindForm(this, isMultiSelect);
    }

    stockRoomLocFindFormGridClickOK (data) {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
        if (this.isMultiSelect) {
            this.isNewRecord = true;
            this.saveChangesInDb(data);
        } else if (data && data.length > 0) {
            this.populateDataInGrid(data[0]);
            this.dataModified();
        }
    }

    populateDataInGrid(locationRecord) {
        this.stockRoomLocationGridKey.location = locationRecord.location;
        this.stockRoomLocationGridKey.locationDesc = locationRecord.locationDesc;
        this.stockRoomLocationGridKey.primaryGtLocationContact = locationRecord.primaryGtLocationContact;
        this.stockRoomLocationGridKey.secondaryGtLocationContact =  locationRecord.secondaryGtLocationContact;
        this.stockRoomLocationGridKey.alternateGtLocationContact = locationRecord.alternateGtLocationContact;
        this.stockRoomLocationGridKey.revisedBy = locationRecord.revisedBy;
        this.stockRoomLocationGridKey.dateModified = locationRecord.dateRevised;
        this.stockRoomLocationGridKey.gtype = locationRecord.gtype;
        this.stockRoomLocationGridKey.stockRoom = locationRecord.stockRoom;
    }

    getStockRoomLocationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'locationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'primaryGtLocationContact',
                "caption":      lang.PRIMARY_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'secondaryGtLocationContact',
                "caption":      lang.SECONDARY_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'alternateGtLocationContact',
                "caption":      lang.ALTERNATE_CONTACT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
                "allowEditing": false,
            },
        ];
        return columns;
    }

    getAssetToStockRoomLocationGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getStockRoomLocationListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            //superOnContentReady( e, true );
            // let dataGrid = getGridInstance(self.assetToStockRoomLocationGridContainer);
            // let keys = e.component.getSelectedRowKeys();
            // if (self.gtAssetToStockRoomLocationGridData && self.gtAssetToStockRoomLocationGridData.length > 0) {
            //     if (keys.length == 0) {
            //         e.component.selectRowsByIndexes(0);
            //         self.currentStockLocationSelectedRecord = dataGrid.getKeyByRowIndex(0);
            //         self.currentStockLocationSelectedRecord = (self.gtAssetToStockRoomLocationGridData && self.gtAssetToStockRoomLocationGridData.length > 0) ?
            //             self.gtAssetToStockRoomLocationGridData[0] : {};
            //     } else {
            //         dataGrid.selectRows(self.currentStockLocationSelectedRecord, false);
            //         e.component.selectRowsByIndexes(self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord));
            //         self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord);
            //         self.currentStockLocationSelectedRecord = self.gtAssetToStockRoomLocationGridData[self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord)];
            //     }
            // }

            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.gridSettings.selectedRowKeys = [];
                    e.component.state(self.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.currentStockLocationSelectedRecord == null) {
                        self.currentStockLocationSelectedRecord = self.gtAssetToStockRoomLocationGridData[0];
                    }
                    self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord);
                    if (self.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.mapSource.load().done((items) => {
                        self.gtAssetToStockRoomLocationGridData = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.currentStockLocationSelectedRecord = e.selectedRowsData[0];
                self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(e.selectedRowsData[0]);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.relationDataEdited == false) {
                    self.currentStockLocationSelectedRecord = e.data;
                    self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(e.data);
                }
                let dataGrid = getGridInstance(self.assetToStockRoomLocationGridContainer);
                dataGrid.selectRows(self.currentStockLocationSelectedRecord, false);
                if ((self.currentStockLocationSelectedRecord.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("location", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("location", "allowEditing", true);
            }
            if (!self.relationDataEdited) {
                self.stockRoomLocationRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.gtAssetToStockRoomLocationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.currentStockLocationSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentStockLocationSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.assetToStockRoomLocationGridContainer);
                dataGrid.selectRows(self.currentStockLocationSelectedRecord, false);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'location') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.location) {
                            container.append(`${options.data.location} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openStockRoomLocationFindForm(${options.rowIndex}, false)"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.location,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.dataModified();
                                    if (e.value) {
                                        self.validateStockRoomLocation(e.value.toUpperCase(), options.rowIndex, cellElement);
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.isGtMasterRecReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openStockRoomLocationFindForm(${options.rowIndex}, false)">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_SUB_TOOL_NUMBER
                        },
                    ];
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.assetToStockRoomLocationGridContainer, self.assetToStockRoomLocationGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.assetToStockRoomLocationGridContainer, self.assetToStockRoomLocationGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    addStockRoomLocationRelation()  {
        if (this.domain.recordEdited) {
            this.warningMessage = this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING');
            angular.element("#gtMasterStockRoomLocationWarningModal").modal("show");
        } else if (this.useAssetStockLocRel !== "T") {
            this.warningMessage = this.getVariMessage('PLEASE_ENABLE_ASSET_TO_STOCK_ROOM_LOCATION_BEFORE_CONTINUING');
            angular.element("#gtMasterStockRoomLocationWarningModal").modal("show");
        } else {
            this.isNewRecord = true;
            this.dataModified();
            let params = {
                "isNew":        true,
                "businessUnit": this.userData.businessUnit
            };
            this.gtAssetToStockRoomLocationGridData.push(params);
            this.currentStockLocationSelectedRecord = params;
        }
    }

    dataModified() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum) {
            this.relationDataEdited = true;
            super.lockGtMaster(this.domain.currentSelectedRecord.toolNum);
        }
    }

    deleteStockRoomLocationRelWarning() {
        if (this.currentStockLocationSelectedRecord) {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element('#yesNoStandardToolNumWarningModal').modal('show');
        }
    }

    modelClickYes() {
        this.deleteStockRoomRel();
    }

    deleteStockRoomRel() {
        this.isDeleting = true;
        this.deletedRow = this.currentStockLocationSelectedRecord;
        this.deletedIndex = this.currentRecordIndex;
        this.removeCurrentRowFromGrid();
        this.relationDataEdited = true;
    }

    saveStockRoomLocationRel() {
        let data = [];
        if (this.deletedRow && this.deletedIndex) {
            data.push(this.deletedRow);
        } else {
            data.push(this.currentStockLocationSelectedRecord);
        }
        this.saveChangesInDb(data);
    }

    saveChangesInDb(relationRecords) {
        let params = {
            "gtype":                        this.userData.gtData.gtype,
            "stockRoom":                    this.userData.gtData.stockRoom,
            "toolNum":                      this.domain.currentSelectedRecord.toolNum,
            "businessUnit":                 this.userData.businessUnit,
            "creating":                     this.isNewRecord,
            "deleting":                     this.isDeleting,
            "assetToStockRoomLocationList": relationRecords
        };
        this.dataService.saveUpdateDeleteGtRoomLocationRel(params)
            .then(data => {
                data = data.data;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element( '#gtMasterStockRoomLocationWarningModal' ).modal( 'show' );
                } else {
                    if (this.isMultiSelect) {
                        this.addBatchDataInGrid(relationRecords);
                    }
                    this.cancelModification();
                }
            });
    }

    addBatchDataInGrid(data) {
        data.forEach(row => {
            this.gtAssetToStockRoomLocationGridData.push(row);
        });
        if (!this.currentRecordIndex) {
            this.currentRecordIndex = 0;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    removeCurrentRowFromGrid() {
        this.gtAssetToStockRoomLocationGridData.splice(this.currentRecordIndex, 1);
        if (this.gtAssetToStockRoomLocationGridData.length > 0) {
            if (this.currentRecordIndex > 0) {
                this.currentRecordIndex--;
            }
            this.currentStockLocationSelectedRecord = this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex];
            let dataGrid = getGridInstance(this.assetToStockRoomLocationGridContainer);
            dataGrid.selectRows(this.currentStockLocationSelectedRecord, false);
        }
    }

    cancelModification() {
        this.relationDataEdited = false;
        this.isNewRecord = false;
        this.isDeleting = false;
        this.deletedRow = null;
        this.deletedIndex = null;
    }

    rowCancelChanges() {
        if (this.isNewRecord) {
            this.removeCurrentRowFromGrid();
        } else if (this.isDeleting) {
            this.gtAssetToStockRoomLocationGridData.splice(this.deletedIndex, 0, this.deletedRow);
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.deletedIndex]);
        } else {
            this.currentStockLocationSelectedRecord = this.stockRoomLocationRecordCopy;
            this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex] = this.currentStockLocationSelectedRecord;
        }
        this.cancelModification();
    }

    prevRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1 && this.currentRecordIndex < this.gtAssetToStockRoomLocationGridData.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.gtAssetToStockRoomLocationGridData && this.gtAssetToStockRoomLocationGridData.length > 1) {
            this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.length - 1;
            this.setRecord(this.gtAssetToStockRoomLocationGridData[this.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentStockLocationSelectedRecord = record;
        this.currentRecordIndex = this.gtAssetToStockRoomLocationGridData.indexOf(this.currentStockLocationSelectedRecord);
        this.updateGridRow();
    }

    allowPrev() {
        return !!(!this.relationDataEdited && this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable && this.currentRecordIndex > 0);
    }

    allowNext() {
        return !!(!this.relationDataEdited && this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable && this.currentRecordIndex < (this.gtAssetToStockRoomLocationGridData.length - 1));
    }

    validateStockRoomLocation(location, rowIndex, cellElement) {
        if (!this.gtLocationList || this.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "gtype":        this.userData.gtData.gtype,
                "status":       "A",
                "stockRoom":    this.userData.gtData.stockRoom,
            };
            this.dataService.listStockRoomLocation(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtLocationList = data.data.gtLocationList;
                    this.actualValidateStockRoomLocation(location, rowIndex, cellElement);
                }
            });
        } else {
            this.actualValidateStockRoomLocation(location, rowIndex, cellElement);
        }
    }

    actualValidateStockRoomLocation(location, rowIndex, cellElement) {
        let dataGrid = getGridInstance(this.assetToStockRoomLocationGridContainer);
        let index = this.gtLocationList.findIndex(row => row.location == location);
        if (index > -1) {
            this.stockRoomLocationGridKey = dataGrid.getKeyByRowIndex(rowIndex);
            this.populateDataInGrid(this.gtLocationList[index]);
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "location");
            });
        }
    }

    isGtMasterDisabled() {
        return  !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.length === 0 || this.domain.viewOnly || this.domain.isGtMasterRecReadOnly;
    }
}

export default GTMasterStockRoomLocationController;
