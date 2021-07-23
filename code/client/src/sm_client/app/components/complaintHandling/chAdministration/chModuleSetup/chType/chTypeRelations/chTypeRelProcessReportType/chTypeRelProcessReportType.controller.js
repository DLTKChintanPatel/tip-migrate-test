// LINT_TAG B3F3C31DDAC86318EB3BCF8A35A2175DE75BC0FCCA07D3367571AD5E10664748
'use strict';
import $log from 'hlog';
import ChTypeController from '../../chType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../../../../grid/grid.controller';

class ChTypeRelProcessReportTypeController extends ChTypeController {
    constructor(chTypeRelProcessReportTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeRelProcessReportType", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chTypeRelProcessReportTypeService = chTypeRelProcessReportTypeService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelation = {};
        this.gridContainer = this.enums.CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_CONTAINER;
        this.gridGenericName = this.enums.CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_GENERIC_NAME;
        this.processRepeortTypes = [];
        this.scope.$on('CH_SHOW_HISTORY_CHANGED', function(event, arg) {
            self.setRelationTabAccess();
        });
        this.scope.$on('CH_TYPE_RECORD_CHANGED', function(event, arg) {
            if (!self.domain.showHistory) {
                self.loadGridData.call(self);
            }
            self.setRelationTabAccess();
        });
        this.setRelationTabAccess();
        this.loadGridData();
    }

    setRelationTabAccess() {
        if (this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && !this.domain.showHistory && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        if (this.processRepeortTypes.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chTypeRelProcessReportTypeService.getChProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.processRepeortTypes = data.chProcessReportList.map(item => item.chRptType);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params = {
                "chType":       this.domain.currentSelectedRecord.chType,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.chTypeRelProcessReportTypeService.getChTypeToProcessReportTypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeRptTypeRelList != null) {
                        this.gridData = data.chTypeRptTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chTypeRelProcessReportTypeService.getGridColumns(this.vari[0], this.processRepeortTypes);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelation, false);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if (self.relationIsScreenReadOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("chRptType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("chRptType", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRelation, false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            }
            if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            e.editorOptions.onValueChanged = function (args) {
                if ( e.dataField == "chRptType" ) {
                    e.row.data.chRptType = args.value;
                }
            };
        };

        gridConfig.onRowUpdated = (row) => {
            self.domain.relationDataEdited = true;
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfig, self.vari[0], false, gridConfig.columns);
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "chType":       this.domain.currentSelectedRecord.chType,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelation = this.gridData[0];
            }
        } else {
            let index = this.gridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let params = {
            "chTypeRptTypeRel": selectedRows[0],
            "businessUnit":     this.userData.businessUnit
        };

        if (params.chTypeRptTypeRel.chRptType) {
            if (this.gridData.map(item => {
                return item.chRptType;
            }).indexOf(this.selectedRelation.chRptType) == this.gridData.map(item => {
                return item.chRptType;
            }).lastIndexOf(this.selectedRelation.chRptType)) {
                this.chTypeRelProcessReportTypeService.saveUpdateChTypeToProcessReportType(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeRptTypeRel;
                            this.gridData[index] = this.selectedRelation;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                });
            } else {
                let warningMessage = this.vari[0].DUPLICATE_CH_TYPE_TO_PROCESS_REPORT_TYPE_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_PROCESS_REPORT_TYPE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = {
            "chTypeRptTypeRel": this.selectedRelation,
            "businessUnit":     this.userData.businessUnit
        };

        this.chTypeRelProcessReportTypeService.deleteChTypeToProcessReportType(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    this.selectedRelation = this.gridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }
}

export default ChTypeRelProcessReportTypeController;