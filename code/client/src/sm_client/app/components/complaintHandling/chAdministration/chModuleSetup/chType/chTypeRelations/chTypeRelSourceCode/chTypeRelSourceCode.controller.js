// LINT_TAG 2D3ED39E8C2F0E98229A6C6F6CB4EC0D120D1B510AD4DB5738D4A8D55DB65E41
'use strict';
import $log from 'hlog';
import ChTypeController from '../../chType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../../../../grid/grid.controller';

import { openSourceCodeFindForm } from '../../../../../../common/sourceCodeFindForm/sourceCodeFindForm.controller';

class ChTypeRelSourceCodeController extends ChTypeController {
    constructor(chTypeRelSourceCodeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, $compile, chTypeService, messageDialogBoxService) {
        super("chTypeRelSourceCode", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.chTypeRelSourceCodeService = chTypeRelSourceCodeService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.gridContainer = this.enums.CH_TYPE_REL_SOURCE_CODE_GRID_CONTAINER;
        this.gridGenericName = this.enums.CH_TYPE_REL_SOURCE_CODE_GRID_GENERIC_NAME;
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
        if (this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && !this.domain.showHistory && !(this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit)) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params = {
                "chType":       this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };

            this.chTypeRelSourceCodeService.getChTypeToSourceList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToSourceList != null) {
                        this.gridData = data.chTypeToSourceList;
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
        gridConfig.columns = self.chTypeRelSourceCodeService.getGridColumns(this.vari[0]);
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

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if (self.relationIsScreenReadOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("sourceCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("sourceCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRelation, false);
            }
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

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'sourceCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.sourceCode) {
                            container.append(`${options.data.sourceCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridSourceCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.sourceCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridSourceCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_SOURCE_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "sourceCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.sourceCode = args.value.toUpperCase();
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfig, self.vari[0], false, gridConfig.columns);
        };

        return gridConfig;
    }

    openGridSourceCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let record = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && record != this.selectedRelation)) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                angular.element('#sourceCodeQuery').modal('show');
                openSourceCodeFindForm(this, this.selectMultipleRelation);
            }
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        angular.element('#sourceCodeQuery').modal('show');
        openSourceCodeFindForm(this, this.selectMultipleRelation);
    }

    sourceCodeFindFormGridClickOK(selectedRows) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.sourceCode == item.sourceCode));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_CH_TYPE_TO_SOURCE_CD_REL;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    let relationList = [];
                    selectedRows.forEach(function(element) {
                        if (element.sourceCode) {
                            let relationRecord = {
                                "chType":           self.domain.currentSelectedRecord.chType,
                                "sourceCode":       element.sourceCode,
                                "origBusinessUnit": element.businessUnit,
                                "businessUnit":     self.userData.businessUnit
                            };
                            relationList.push(relationRecord);
                        }
                    });
                    let params = {
                        "chTypeToSourceList": relationList,
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.saveRelations(params);
                }
            }
        } else {
            if (selectedRows && selectedRows[0].sourceCode) {
                this.selectedRelation.sourceCode = selectedRows[0].sourceCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].sourceDesc;
                this.domain.relationDataEdited = true;
            }
        }
        angular.element('#sourceCodeQuery').modal('hide');
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "sourceCode":       null,
            "description":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
        this.openGridSourceCodeFindForm(index);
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
        this.selectMultipleRelation = false;
    }

    saveRelationChanges() {
        if (this.selectedRelation.sourceCode) {
            if (this.gridData.map(item => {
                return item.sourceCode;
            }).indexOf(this.selectedRelation.sourceCode) == this.gridData.map(item => {
                return item.sourceCode;
            }).lastIndexOf(this.selectedRelation.sourceCode)) {
                let params = {
                    "chTypeToSourceList": [ this.selectedRelation ],
                    "businessUnit":       this.userData.businessUnit
                };
                this.saveRelations(params);
            } else {
                let warningMessage = this.vari[0].DUPLICATE_CH_TYPE_TO_SOURCE_CD_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_SOURCE_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params) {
        this.chTypeRelSourceCodeService.saveUpdateChTypeToSource(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.chTypeToSourceList && data.chTypeToSourceList.length > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToSourceList);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToSourceList[0];
                            this.gridData[index] = this.selectedRelation;
                        }
                    }
                }

                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
                this.selectMultipleRelation = false;
            }
        });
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
            "chTypeToSource": this.selectedRelation,
            "businessUnit":   this.selectedRelation.businessUnit
        };

        this.chTypeRelSourceCodeService.deleteChTypeToSource(params).then(data => {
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

export default ChTypeRelSourceCodeController;