'use strict';

import GTMasterController from "../gtMaster.controller";
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from "../../../grid/grid.controller";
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

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveGtMaster();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.domain.gtMaster = angular.copy(self.domain.currentSelectedRecord);
            self.loadData();
        });

        this.loadData();
    }

    loadData() {
        if (this.domain.gtMaster.gtMasterExt)  {
            this.useAssetToStockLocRel = this.domain.gtMaster.gtMasterExt.useAssetToStockLocRel;
        } else {
            this.useAssetToStockLocRel = 'F';
        }
        this.getAssetToStockRoomLocationRelList();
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
                        this.gtAssetToStockRoomLocationGridData = data.assetToStockRoomLocationList;
                    }
                });
        }
    }

    saveGtMaster() {
        if (this.domain.gtMaster.gtMasterExt)  {
            this.domain.gtMaster.gtMasterExt = {};
        }
        this.domain.gtMaster.gtMasterExt.useAssetToStockLocRel = this.useAssetToStockLocRel;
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

        } else if (data && data.length > 0) {
            this.populateDataInGrid(data[0]);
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
                "alignment": 'center',
                "dataField": 'locationDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'primaryGtLocationContact',
                "caption":   lang.PRIMARY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'secondaryGtLocationContact',
                "caption":   lang.SECONDARY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'alternateGtLocationContact',
                "caption":   lang.ALTERNATE_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.dateRevised,
                "dataType":  'date'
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
            superOnContentReady( e, true );
            let dataGrid = getGridInstance(self.assetToStockRoomLocationGridContainer);
            let keys = e.component.getSelectedRowKeys();
            if (self.gtAssetToStockRoomLocationGridData && self.gtAssetToStockRoomLocationGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.currentStockLocationSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.currentStockLocationSelectedRecord = (self.gtAssetToStockRoomLocationGridData && self.gtAssetToStockRoomLocationGridData.length > 0) ? self.gtAssetToStockRoomLocationGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.currentStockLocationSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord));
                    self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord);
                    self.currentStockLocationSelectedRecord = self.gtAssetToStockRoomLocationGridData[self.gtAssetToStockRoomLocationGridData.indexOf(self.currentStockLocationSelectedRecord)];
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            self.currentRecordIndex = self.gtAssetToStockRoomLocationGridData.indexOf(e.selectedRowsData[0]);
            self.currentStockLocationSelectedRecord = self.gtAssetToStockRoomLocationGridData[self.gtAssetToStockRoomLocationGridData.indexOf(e.selectedRowsData[0])];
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit)  || this.domain.isGtMasterRecReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("location", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("location", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.stockRoomLocationRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            var index = self.gtAssetToStockRoomLocationGridData.indexOf(e.data);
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
                                    options.data.isLocationUpdated = true;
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
        } else if (this.useAssetToStockLocRel != "T") {
            this.warningMessage = this.getVariMessage('PLEASE_ENABLE_ASSET_TO_STOCK_ROOM_LOCATION_BEFORE_CONTINUING');
            angular.element("#gtMasterStockRoomLocationWarningModal").modal("show");
        } else {
            this.stockRoomLocationNewRecord = true;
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

    saveStockRoomLocationRel() {
        let data = [];
        data.push(this.currentStockLocationSelectedRecord);
        let param = {
            "toolNum":                      this.domain.currentSelectedRecord.toolNum,
            "businessUnit":                 this.userData.businessUnit,
            "creating":                     this.stockRoomLocationNewRecord,
            "assetToStockRoomLocationList": data
        };
        this.dataService.saveUpdateDeleteGtRoomLocationRel(param)
            .then(data => {
                data = data.data;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element( '#gtMasterStockRoomLocationWarningModal' ).modal( 'show' );
                } else {
                    this.rowCancelChanges();
                }
            });
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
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
        return !!(this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable && this.currentRecordIndex > 0);
    }

    allowNext() {
        return !!(this.gtAssetToStockRoomLocationGridData && this.domain.saveDataDisable && this.currentRecordIndex < (this.gtAssetToStockRoomLocationGridData.length - 1));
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.assetToStockRoomLocationGridContainer);
        dataGrid.selectRows(this.currentStockLocationSelectedRecord, false);
    }

    disableDeleteBtn() {
        return this.domain.recordEdited || this.domain.viewOnly || this.domain.isGtMasterRecReadOnly || !this.useAssetToStockLocRel || this.relationDataEdited;
    }
}

export default GTMasterStockRoomLocationController;
