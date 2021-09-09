// LINT_TAG 785C9C6B3E21D974071EC17426DA4A9BFAAF8E6DFE419741BD0B5E1CEE2C4E90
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

class RskTypeRelCaTypeController extends RskTypeController {
    constructor(rskTypeRelCaTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelCaType", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.rskTypeRelCaTypeService = rskTypeRelCaTypeService;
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
        this.gridContainer = this.enums.RSK_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER;
        this.rskTypeRelCaTypeListGenericName = this.enums.RSK_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME;
        this.createMapSource();
        this.loadCaTypeList();
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;

        this.scope.$on('RSK_TYPE_RECORD_CHANGED', (event, arg) => {
            this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            this.loadGridData();
        });
    }

    loadCaTypeList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.rskTypeRelCaTypeService.getCaTypeCurrentList(params).then(data => {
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
                "rskType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.rskTypeRelCaTypeService.getRskTypeCaTypeRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeCaTypeRelList != null) {
                        this.gridData = data.rskTypeCaTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                    this.gridData.forEach(data => this.updateCaDescription(data));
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
        let gridColumns = self.rskTypeRelCaTypeService.getGridColumns(this.vari[0]);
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
                } else if (col.dataField === 'riskImpact') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": [
                                    { "riskImpact": self.getVariMessage('RISK_IMPACT_LOW') },
                                    { "riskImpact": self.getVariMessage('RISK_IMPACT_MEDIUM') },
                                    { "riskImpact": self.getVariMessage('RISK_IMPACT_HIGH') },
                                    { "riskImpact": self.getVariMessage('RISK_IMPACT_EXTREME') }
                                ]
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'riskImpact',
                        "displayExpr": 'riskImpact'
                    };
                }
            } );
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'caType') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.caType = args.value;
                        self.domain.relationDataEdited = true;
                        self.updateCaDescription(e.row.data);
                    };
                } else if (e.dataField == 'riskImpact') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.riskImpact = args.value;
                        self.domain.relationDataEdited = true;
                    };
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.rskTypeRelCaTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.rskTypeRelCaTypeListGenericName, self.gridConfigList, self.vari[0], false);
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
            "rskType":      this.domain.currentSelectedRecord.type,
            "caType":       "",
            "riskImpact":   "",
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

    updateCaDescription (row) {
        let caType = this.caTypeList.find(item => item.type == row.caType);
        if (caType) {
            row.description = caType.typeDesc;
        } else {
            row.description = null;
        }
    }

    saveRelationChanges() {
        let params = {
            "rskTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        if (params.rskTypeCaTypeRelRecord.caType && params.rskTypeCaTypeRelRecord.riskImpact) {
            this.rskTypeRelCaTypeService.updateSaveRskTypeRelCaTypeRecord(params).then(data => {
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
                    this.updateCaDescription(data.rskTypeCaTypeRelRecord);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeCaTypeRelRecord;
                    } else {
                        this.gridData.push(data.rskTypeCaTypeRelRecord);
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                    this.createMapSource();
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("INVALID_CA_TYPE_RISK_IMPACT_COMBINATION"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
            "rskTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        this.rskTypeRelCaTypeService.deleteRskTypeCaTypeRelRecord(params).then(data => {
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

export default RskTypeRelCaTypeController;
