// LINT_TAG C5FDE9EC6A28E176BE5B13985F78A7CF1DE4D2B936C4021D7271CD1D62CF7AC6
'use strict';

import $log from 'hlog';
import { isNull } from 'lodash';
import CmTypeController from '../../cmType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../../grid/grid.controller';

class CmTypeRelProcessReportController extends CmTypeController {
    constructor(cmTypeRelProcessReportService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, $compile, cmTypeService, messageDialogBoxService) {
        super("cmTypeRelProcessReport", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.cmTypeRelProcessReportService = cmTypeRelProcessReportService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isAddingProcessReportRelation = true;
        this.gridContainer = this.enums.CM_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
        this.cmTypeRelProcessReportListGenericName = this.enums.CM_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
        this.loadProcessReportList();
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly;

        this.scope.$on('CM_TYPE_RECORD_CHANGED', (event, arg) => {
            self.loadGridData.call(self);
        });
    }

    loadProcessReportList() {
        let params = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.cmTypeRelProcessReportService.getCmProcessReportList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNull(data.apqProcessReportList)) {   // Need to change when CM Process Report is done
                    this.processReportList = data.apqProcessReportList.map(function(abc){return abc.apqRptType;});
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
                "type":   this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.cmTypeRelProcessReportService.getCmTypeReportTypeRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeReportTypeRelList != null) {
                        this.gridData = data.cmTypeReportTypeRelList;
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
        let gridColumns = self.cmTypeRelProcessReportService.getGridColumns(this.vari[0], this.processReportList);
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
                e.component.columnOption("cmRptType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("cmRptType", "allowEditing", true);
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

        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     $.each( columns, function ( index, col ) {
        //         if (col.dataField === 'cmRptType') {
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     var dataSourceConfiguration = {
        //                         "store": self.processReportList
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'cmRptType',
        //                 "displayExpr": 'cmRptType'
        //             };
        //         }
        //     } );
        // };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'cmRptType') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.cmRptType = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.cmTypeRelProcessReportListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.cmTypeRelProcessReportListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "cmType":      this.domain.currentSelectedRecord.type,
            "cmRptType":   "",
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
            "cmTypeReportTypeRelRecord": this.selectedRelation,
            "businessUnit":               this.userData.businessUnit
        };
        if (params.cmTypeReportTypeRelRecord.cmRptType) {
            this.cmTypeRelProcessReportService.updateSaveCmReportTypeRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.cmTypeReportTypeRelRecord;
                    } else {
                        this.gridData.push(data.cmTypeReportTypeRelRecord);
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
            "cmTypeReportTypeRelRecord": this.selectedRelation
        };
        this.cmTypeRelProcessReportService.deleteCmTypeReportTypeRelRecord(params).then(data => {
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
    }
}

export default CmTypeRelProcessReportController;
