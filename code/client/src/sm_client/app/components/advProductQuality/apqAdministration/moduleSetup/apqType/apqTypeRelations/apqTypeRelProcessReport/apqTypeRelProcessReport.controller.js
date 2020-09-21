// LINT_TAG 67A0570569F245EDB4827137D94A2F53D09A8CA73664E553883E90A3569A7332
'use strict';

import $log from 'hlog';
import ApqTypeController from '../../apqType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../../grid/grid.controller';

class ApqTypeRelProcessReportController extends ApqTypeController {
    constructor(apqTypeRelProcessReportService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, $compile, apqTypeService, messageDialogBoxService) {
        super("apqTypeRelProcessReport", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.$compile = $compile;
        this.apqTypeRelProcessReportService = apqTypeRelProcessReportService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isAddingProcessReportRelation = true;
        this.gridContainer = this.enums.APQ_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.apqTypeRelProcessReportListGenericName = this.enums.APQ_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        // if (this.userData.menuAccessMap.CAtsApprovalGroupRelations182 && this.userData.menuAccessMap.CAtsApprovalGroupRelations182.accessType == 'E') {
        //     this.relationIsScreenReadOnly = false;
        // } else {
        //     this.relationIsScreenReadOnly = true;
        // }
        this.loadProcessReportList();

        this.scope.$on('APQ_TYPE_RECORD_CHANGED', (event, arg) => {
            self.loadGridData.call(self);
        });
    }

    loadProcessReportList() {
        let params = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.apqTypeRelProcessReportService.getApqProcessReportList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.apqProcessReportList != null) {
                    this.processReportList = data.apqProcessReportList;
                } else {
                    this.processReportList = [];
                }
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.apqTypeRelProcessReportService.getApqTypeReportTypeRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeProcessReportRelList != null) {
                        this.gridData = data.apqTypeProcessReportRelList;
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
        let gridColumns = self.apqTypeRelProcessReportService.getGridColumns(this.vari[0]);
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
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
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
            $log.info('onCellClick', e);
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("caRptType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("caRptType", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'caRptType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.ProcessReportList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'caRptType',
                        "displayExpr": 'caRptType'
                    };
                }
            } );
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'caRptType') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.caRptType = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.apqTypeRelProcessReportListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.apqTypeRelProcessReportListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "apqType":      this.domain.currentSelectedRecord.type,
            "caRptType":    "",
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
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
    }

    saveRelationChanges() {
        let params = {
            "apqTypeProcessReportRelRecord": this.selectedRelation,
            "isNew":                         this.isCreatingNewRelation,
            "businessUnit":                  this.userData.businessUnit
        };

        if (params.apqTypeProcessReportRelRecord.caRptType) {
            this.apqTypeRelProcessReportService.updateSaveApqReportTypeRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.apqTypeProcessReportRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            "type":         this.selectedRelation.apqType,
            "apqRptType":   this.selectedRelation.apqRptType,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.apqTypeRelProcessReportService.deleteApqTypeProcessReportRelRecord(params).then(data => {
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
    }
}

export default ApqTypeRelProcessReportController;
