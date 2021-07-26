// LINT_TAG AFC9312F9E130BEE756B0C4E9A45F1A3B0821B4CBA86274BE11A35380957F5F6
'use strict';
import $log from 'hlog';
import RskTypeController from '../../rskType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../../grid/grid.controller';

import { openProcessCodeFindForm } from '../../../../../../common/processCodeFindForm/processCodeFindForm.controller';

class RskTypeRelProcessReportController extends RskTypeController {
    constructor(rskTypeRelProcessReportService, dataService, $state, rskTypeDomain, $q, $scope, $location, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelProcessReportService", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.rskTypeRelProcessReportService = rskTypeRelProcessReportService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.processRepeortTypes = [];
        this.gridContainer = this.enums.RSK_TYPE_REL_PROCESS_REPORT_GRID_CONTAINER;
        this.gridGenericName = this.enums.RSK_TYPE_REL_PROCESS_REPORT_GENERIC_NAME;
        //this.rskTypeRelProcessReportGridContainer =
        //this.rskTypeRelProcessReportGenericName =
        if (this.userData.menuAccessMap.RSKfrmRskType1124 && this.userData.menuAccessMap.RSKfrmRskType1124.accessType == 'E') {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        this.scope.$on('RSK_TYPE_RECORD_CHANGED', function(event, arg) {
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    // loadGridData() {
    //     this.gridConfig = this.getGridConfig();
    //     if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
    //         let params = {
    //             "type":         this.domain.currentSelectedRecord.type,
    //             "businessUnit": this.domain.currentSelectedRecord.businessUnit
    //         };

    //         this.rskTypeRelProcessReportService.getRskProcessReportList(params).then(data => {
    //             if (data.message) {
    //                 let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 if (data.rskTypeProcessCdRelList != null) {
    //                     this.gridData = data.rskTypeProcessCdRelList;
    //                 } else {
    //                     this.gridData = [];
    //                 }
    //             }
    //         });
    // //     }
    // }

    loadGridData() {
        if (this.processRepeortTypes.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.rskTypeRelProcessReportService.getRskProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.processRepeortTypes = data.rskProcessReportList.map(item => item.rskRptType);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "rskType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.rskTypeRelProcessReportService.getRskTypeRelProcessReportList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeReportTypeRelList  != null) {
                        this.gridData = data.rskTypeReportTypeRelList ;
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
        gridConfig.columns = self.rskTypeRelProcessReportService.getGridColumns(this.vari[0], this.processRepeortTypes);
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
                e.component.columnOption("reportSetupType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("reportSetupType", "allowEditing", true);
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
                if ( e.dataField == "reportSetupType" ) {
                    e.row.data.reportSetupType = args.value;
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

    openGridProcessCodeFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this, this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this, this.selectMultipleRelation);
    }

    processCodeFindFormGridClickOK(selectedRows) {
        angular.element('#processCodeQuery').modal('hide');
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.processCode == item.processCode));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_RSK_TYPE_TO_PROCESS_CD_REL;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(function(element) {
                        if (element.processCode) {
                            let params = {
                                "rskTypeProcessCdRelRecord": {
                                    "rskType":          self.domain.currentSelectedRecord.type,
                                    "processCode":      element.processCode,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     self.userData.businessUnit
                                },
                                "isNew": true
                            };

                            self.rskTypeRelProcessReportService.updateSaveRskTypeProcessCdRelRecord(params).then(data => {
                                if (data.message) {
                                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.gridData.push(data.rskTypeProcessCdRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].processCode) {
                this.selectedRelation.processCode = selectedRows[0].processCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.processDesc = selectedRows[0].processDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":      this.domain.currentSelectedRecord.type,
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
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let params = {
            "rskTypeRptTypeRel": selectedRows[0],
            "isNew":             this.isCreatingNewRelation
        };

        if (params.rskTypeRptTypeRel.reportSetupType) {
            if (this.gridData.map(item => {
                return item.reportSetupType;
            }).indexOf(this.selectedRelation.reportSetupType) == this.gridData.map(item => {
                return item.reportSetupType;
            }).lastIndexOf(this.selectedRelation.reportSetupType)) {
                this.rskTypeRelProcessReportService.updateSaveRskTypeRelProcessReportRecord(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.rskTypeProcessReportRelRecord;
                            this.gridData[index] = this.selectedRelation;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                });
            } else {
                let warningMessage = this.vari[0].DUPLICATE_RSK_TYPE_TO_PROCESS_REPORT_TYPE_REL;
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
            "rskTypeRptTypeRel": this.selectedRelation,
            "businessUnit":      this.userData.businessUnit
        };


        this.rskTypeRelProcessReportService.deleteRskTypeRelProcessReportType(params).then(data => {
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

export default RskTypeRelProcessReportController;