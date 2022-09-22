// LINT_TAG 3AC61B3E0F7A899DA9D240D9EF4253674692AAC1F8EF9A0F3E0012AF8EFB4785
'use strict';

import $log from 'hlog';
import FmeTypeController from '../../fmeType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../../grid/grid.controller';

class FmeTypeRelCaTypeController extends FmeTypeController {
    constructor(fmeTypeRelCaTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, $compile, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeRelCaType", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.fmeTypeRelCaTypeService = fmeTypeRelCaTypeService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.currentRelationGridResults = [];
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isFilteredOrSorted = false;
        this.findFormLoaded = {};
        this.isAddingCaTypeRelation = true;
        this.gridContainer = this.enums.FME_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeRelCaTypeListGenericName = this.enums.FME_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME;
        this.createMapSource();
        this.loadCaTypeList();
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;

        this.scope.$on('FME_TYPE_RECORD_CHANGED', (event, arg) => {
            this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            this.loadGridData();
        });
    }

    loadCaTypeList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.fmeTypeRelCaTypeService.getCaTypeCurrentList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeList != null) {
                        this.caTypeList = data.caTypeList;
                    } else {
                        this.caTypeList = [];
                    }
                    this.loadGridData();
                }
            });
        } else {
            this.caTypeList = [];
            this.loadGridData();
        }
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "fmeType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.fmeTypeRelCaTypeService.getFmeTypeCaTypeRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeCaTypeRelList != null) {
                        this.gridData = data.fmeTypeCaTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                    for (let data of this.gridData) {
                        let caType = this.caTypeList.find(item => item.type == data.caType);
                        if (caType) {
                            data.description = caType.typeDesc;
                        } else {
                            data.description = null;
                        }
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
        let gridColumns = self.fmeTypeRelCaTypeService.getGridColumns(this.vari[0]);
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
                    self.currentRelationGridResults.load().done(function(items) {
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
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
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
                if (col.dataField === 'caType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.caTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'type',
                        "displayExpr": 'type'
                    };
                }
            } );
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'caType') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.caType = args.value;
                    self.domain.relationDataEdited = true;
                    let caType = self.caTypeList.find(item => item.type == args.value);
                    if (caType) {
                        e.row.data.description = caType.typeDesc;
                    } else {
                        e.row.data.description = null;
                    }
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.fmeTypeRelCaTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.fmeTypeRelCaTypeListGenericName, self.gridConfigList, self.vari[0], false);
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
        let newRelation = {
            "fmeType":      this.domain.currentSelectedRecord.type,
            "caType":       "",
            "businessUnit": this.userData.businessUnit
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
        let params = {
            "fmeTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        if (params.fmeTypeCaTypeRelRecord.caType) {
            this.fmeTypeRelCaTypeService.updateSaveFmeCaTypeRelRecord(params).then(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                let dataGrid = getGridInstance(this.gridContainer);
                                dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "caType"));
                                dataGrid.editCell(this.selectedRelationIndex, 'caType');
                            }, 100);
                        });
                    }
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.fmeTypeCaTypeRelRecord;
                    } else {
                        this.gridData.push(data.fmeTypeCaTypeRelRecord);
                        index = this.gridData.length - 1;
                    }
                    let caType = this.caTypeList.find(item => item.type == this.gridData[index].caType);
                    if (caType) {
                        this.gridData[index].description = caType.typeDesc;
                    } else {
                        this.gridData[index].description = null;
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
                    dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "caType"));
                    dataGrid.editCell(this.selectedRelationIndex, 'caType');
                }, 0);
            });
        }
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
            "fmeTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        this.fmeTypeRelCaTypeService.deleteFmeTypeCaTypeRelRecord(params).then(data => {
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

export default FmeTypeRelCaTypeController;
