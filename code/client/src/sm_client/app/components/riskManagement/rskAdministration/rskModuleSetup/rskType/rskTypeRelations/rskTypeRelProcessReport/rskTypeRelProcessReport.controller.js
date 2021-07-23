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
        super("rskTypeRelProcessReport", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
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
        // this.gridContainer = "rskTypeRelProcessReport";
        // this.gridGenericName = this.enums.RSK_TYPE_REL_PROC_CODE_GENERIC_NAME;
        this.rskTypeRelProcessReportGridContainer = this.enums.RSK_TYPE_REL_PROCESS_REPORT_GRID_CONTAINER;
        this.rskTypeRelProcessReportGenericName = this.enums.RSK_TYPE_REL_PROCESS_REPORT_GENERIC_NAME;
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
            this.chTypeRelProcessReportTypeService.getChProcessReportList(params).then(data => {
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
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params = {
                "chType":       this.domain.currentSelectedRecord.chType,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.chTypeRelProcessReportTypeService.getRskTypeToProcessReportTypeList(params).then(data => {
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
        gridConfig.columns = self.rskTypeRelProcessReportService.getGridColumns(this.vari[0]);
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
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                    self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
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
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("processCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("processCode", "allowEditing", true);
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
            var index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'processCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.processCode) {
                            container.append(`${options.data.processCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridProcessCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.processCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridProcessCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "processCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.processCode = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.rskTypeRelProcessReportGridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskTypeRelProcessReportGridContainer, self.rskTypeRelProcessReportGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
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
                                    "rskType":           self.domain.currentSelectedRecord.type,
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
            "rskType":           this.domain.currentSelectedRecord.type,
            "processCode":      null,
            "processDesc":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.rskTypeRelProcessReportGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridProcessCodeFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.rskTypeRelProcessReportGridContainer);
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
            "rskTypeProcessCdRelRecord": this.selectedRelation,
            "isNew":                    this.isCreatingNewRelation
        };

        if (params.rskTypeProcessCdRelRecord.processCode) {
            this.rskTypeRelProcessReportService.updateSaveRskTypeProcessCdRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeProcessCdRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING;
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
            "rskType":       this.selectedRelation.rskType,
            "processCode":  this.selectedRelation.processCode,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.rskTypeRelProcessReportService.deleteRskTypeProcessCdRelRecord(params).then(data => {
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
                    let dataGrid = getGridInstance(this.rskTypeRelProcessReportGridContainer);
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