// LINT_TAG C6BE2B3767B44930AB46B17D5EAE5B96DF89A7671377B1FEC1DC6AE046B85CB6
'use strict';

import $log from 'hlog';
import RskTypeController from '../../rskType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../../grid/grid.controller';

class RskTypeRelProcessReportController extends RskTypeController {
    constructor(rskTypeRelProcessReportService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelProcessReport", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.rskTypeRelProcessReportService = rskTypeRelProcessReportService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.currentRelationGridResults = [];
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isFilteredOrSorted = false;
        this.findFormLoaded = {};
        this.isAddingProcessReportRelation = true;
        this.gridContainer = this.enums.RSK_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.rskTypeRelProcessReportListGenericName = this.enums.RSK_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        this.createMapSource();
        this.loadProcessReportList();
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;

        this.scope.$on('RSK_TYPE_RECORD_CHANGED', (event, arg) => {
            this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            this.loadGridData();
        });
    }

    loadProcessReportList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.rskTypeRelProcessReportService.getRskProcessReportList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskProcessReportList != null) {
                        this.processReportList = data.rskProcessReportList.map(item => item.rskRptType);
                    } else {
                        this.processReportList = [];
                    }
                    this.loadGridData();
                }
            });
        } else {
            this.processReportList = [];
            this.loadGridData();
        }
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "rskType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.rskTypeRelProcessReportService.getRskTypeRelProcessReportList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeReportTypeRelList != null) {
                        this.gridData = data.rskTypeReportTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                    this.createMapSource();
                }
            });
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridData.slice(),
            "paginate": false
        });
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        let gridColumns = self.rskTypeRelProcessReportService.getGridColumns(this.vari[0], this.processReportList);
        gridConfig.columns = gridColumns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentRelationGridResults = self.mapSource.store()._array.slice();
                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load().done(function(items) {
                        self.currentRelationGridResults = items;
                        if (!self.firstLoad) {
                            let oldSelectedRelationIndex = self.selectedRelationIndex;
                            let oldSelectedRelation = self.selectedRelation;
                            self.selectedRelationIndex = self.currentRelationGridResults.indexOf(self.domain.currentSelectedRecord);
                            if (self.selectedRelationIndex < 0) {
                                self.selectedRelationIndex = 0;
                                self.selectedRelation = null;
                            } else {
                                self.selectedRelation = self.currentRelationGridResults[self.selectedRelationIndex];
                                if (oldSelectedRelationIndex != oldCurrentRecordIndex || self.domain.currentSelectedRecord != oldSelectedRelation) {
                                    self.changeSelectedRow();
                                }
                            }
                        } else {
                            self.firstLoad = false;
                        }
                    });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (self.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("rskRptType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("rskRptType", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelationIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'rskRptType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.processReportList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'rskRptType',
                        "displayExpr": 'rskRptType'
                    };
                }
            } );
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'rskRptType') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.rskRptType = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };
        
        gridConfig.onRowUpdating = ( e ) => {
            self.domain.relationDataEdited = true;
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.rskTypeRelProcessReportListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.rskTypeRelProcessReportListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    isDeleteDisabled () {
        return this.disableDeleteButton || !this.selectedRelation || Object.keys(this.selectedRelation).length == 0;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.selectedRelation, false);
        this.scrollToSelectedListRow(dataGrid, this.selectedRelationIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let initReportSetupType = '';
        let newRelation = {
            "rskType":         this.domain.currentSelectedRecord.type,
            "reportSetupType": initReportSetupType,
            "businessUnit":    this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.createMapSource();
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.gridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.createMapSource();
    }

    saveRelationChanges() {
        getGridInstance(this.gridContainer).saveEditData().then(() => {
            let params = {
                "rskTypeRptTypeRel": this.selectedRelation,
                "businessUnit":      this.userData.businessUnit
            };
            if (params.rskTypeRptTypeRel.reportSetupType) {
                this.rskTypeRelProcessReportService.updateSaveRskTypeRelProcessReportRecord(params).then(data => {
                    if (data.message) {
                        if (data.message != 'DUPLICATE') {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    let dataGrid = getGridInstance(this.gridContainer);
                                    dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "reportSetupType"));
                                    dataGrid.editCell(this.selectedRelationIndex, 'reportSetupType');
                                }, 100);
                            });
                        }
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.gridData[index] = data.rskTypeProcessReportRelRecord;
                        } else {
                            this.gridData.push(data.rskTypeProcessReportRelRecord);
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                        this.createMapSource();
                    }
                });
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        let dataGrid = getGridInstance(this.gridContainer);
                        dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "reportSetupType"));
                        dataGrid.editCell(this.selectedRelationIndex, 'reportSetupType');
                    }, 0);
                });
            }
        });
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "rskTypeRptTypeRel": this.selectedRelation,
            "businessUnit":      this.selectedRelation.businessUnit
        };
        this.rskTypeRelProcessReportService.deleteRskTypeRelProcessReportType(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
        this.createMapSource();
    }
}

export default RskTypeRelProcessReportController;
