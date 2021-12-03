// LINT_TAG 75F17AB9A136540FA1186FD3AD3E0FA7E4F28076C8294E359005735E6CF42489
'use strict';

import $log from 'hlog';
import { isNull } from 'lodash';
import CmTypeController from '../../cmType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    gridGetRowIndexByKey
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
                if (!isNull(data.cmProcessReportList)) {
                    this.processReportList = data.cmProcessReportList.map((item) => {
                        return item.cmRptType;
                    });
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
            "cmType":       this.domain.currentSelectedRecord.type,
            "cmRptType":    "",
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
            "businessUnit":              this.userData.businessUnit
        };
        if (params.cmTypeReportTypeRelRecord.cmRptType) {
            let self = this;
            this.cmTypeRelProcessReportService.updateSaveCmReportTypeRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        if (data.message == "DUPLICATE_CM_TYPE_TO_PROCESS_REPORT_REL" || data.message == "PLEASE_ENTER_VALID_PROCESS_REPORT"
                            || data.message == "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING") {
                            let dataGrid = getGridInstance(self.gridContainer);
                            let index = gridGetRowIndexByKey(self.gridContainer, self.selectedRelation);
                            dataGrid.focus(dataGrid.getCellElement(index, 'cmRptType'));
                            dataGrid.editCell(index, "cmRptType");
                        }
                    });
                } else {
                    let index = self.gridData.indexOf(self.selectedRelation);
                    if (index != -1) {
                        self.gridData[index] = data.cmTypeReportTypeRelRecord;
                    } else {
                        self.gridData.push(data.cmTypeReportTypeRelRecord);
                    }
                    self.isCreatingNewRelation = false;
                    self.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(this.gridContainer);
                let index = gridGetRowIndexByKey(this.gridContainer, this.selectedRelation);
                dataGrid.focus(dataGrid.getCellElement(index, 'cmRptType'));
                dataGrid.editCell(index, "cmRptType");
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.relationDataEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CmTypeRelProcessReportController;
