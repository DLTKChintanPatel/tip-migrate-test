// LINT_TAG 9FFD525433A1A3469A0F77049073BF282C4CB449586FAE48703D1AD8674D2824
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

import { openPotenialAreasOfImpactFindForm } from '../../../../../../common/causeCodeFindForm/causeCodeFindForm.controller';

class RskTypeRelPotenialAreasOfImpactController extends RskTypeController {
    constructor(rskTypeRelPotentialAreasOfImpactService, dataService, $state, rskTypeDomain, $q, $scope, $location, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelPotenialAreasOfImpact", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.rskTypeRelPotentialAreasOfImpactService = rskTypeRelPotentialAreasOfImpactService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.rskTypeAreaOfImpactData = [];
        this.rskTypeAreaOfImpactDataMap = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.gridContainer = this.enums.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.RSK_TYPE_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME;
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

    loadGridData() {

        if (this.rskTypeAreaOfImpactData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.rskTypeRelPotentialAreasOfImpactService.getRskTypePotentialAreasOfImpactList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskTypeAreaOfImpactDataMap = data.rskTypePotAreaOfImpactRelList.reduce((acc, item) => Object.assign(acc, { [item.type]: item }), {});
                    this.rskTypeAreaOfImpactData = data.rskTypePotAreaOfImpactRelList.map(item => item.type);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.rskTypeRelPotentialAreasOfImpactService.getRskTypePotentialAreasOfImpactList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypePotentialAreasOfImpactRelList != null) {
                        this.gridData = data.rskTypePotentialAreasOfImpactRelList;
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
        gridConfig.columns = self.rskTypeRelPotentialAreasOfImpactService.getGridColumns(this.vari[0]);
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
                e.component.columnOption("causeCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("causeCode", "allowEditing", true);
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
                if (col.dataField === 'causeCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.causeCode) {
                            container.append(`${options.data.causeCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridPotenialAreasOfImpactFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.causeCode,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridPotenialAreasOfImpactFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_CAUSE_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "causeCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.causeCode = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridContainerGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridContainerGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    openGridPotenialAreasOfImpactFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#causeCodeQuery').modal('show');
            openPotenialAreasOfImpactFindForm(this, 'CA', this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        angular.element('#causeCodeQuery').modal('show');
        openPotenialAreasOfImpactFindForm(this, 'CA', this.selectMultipleRelation);
    }

    causeCodeFindFormGridMutipleClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            let exist = selectedRows.some(item => this.gridData.some(item2 => item2.causeCode == item.causeCode));
            if (exist) {
                let warningMessage = this.vari[0].DUPLICATE_RSK_TYPE_TO_CAUSE_CD_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let self = this;
                selectedRows.forEach(function(element) {
                    if (element.causeCode) {
                        let params = {
                            "rskTypeCauseCdRelRecord": {
                                "rskType":           self.domain.currentSelectedRecord.type,
                                "causeCode":        element.causeCode,
                                "origBusinessUnit": element.businessUnit,
                                "businessUnit":     self.userData.businessUnit
                            },
                            "isNew": true
                        };

                        self.rskTypeRelPotentialAreasOfImpactService.updateSaveRskTypeCauseCdRelRecord(params).then(data => {
                            if (data.message) {
                                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                self.gridData.push(data.rskTypeCauseCdRelRecord);
                            }
                        });
                    }
                });
            }
        }
    }

    causeCodeFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.causeCode) {
            this.selectedRelation.causeCode = selectedRow.causeCode;
            this.selectedRelation.origBusinessUnit = selectedRow.businessUnit;
            this.selectedRelation.causeLongDesc = selectedRow.causeLongDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":           this.domain.currentSelectedRecord.type,
            "causeCode":        null,
            "causeLongDesc":    null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridPotenialAreasOfImpactFindForm(this.selectedRelationIndex);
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
            "rskTypeCauseCdRelRecord": this.selectedRelation,
            "isNew":                   this.isCreatingNewRelation
        };

        //   if (params.rskTypePotentialAreasOfImpactRelList.) {
        this.rskTypeRelPotentialAreasOfImpactService.updateSaveRskTypePotentialAreasOfImpactRecord(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.gridData.indexOf(this.selectedRelation);
                if (index != -1) {
                    this.gridData[index] = data.rskTypePotentialAreasOfImpactRelList;
                }
                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
            }
        });
        // } else {
        //     let warningMessage = this.vari[0].ENTER_VALID_CAUSE_CODE;
        //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        // }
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
            "causeCode":    this.selectedRelation.causeCode,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.rskTypeRelPotentialAreasOfImpactService.deleteRskTypeCauseCdRelRecord(params).then(data => {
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

export default RskTypeRelPotenialAreasOfImpactController;