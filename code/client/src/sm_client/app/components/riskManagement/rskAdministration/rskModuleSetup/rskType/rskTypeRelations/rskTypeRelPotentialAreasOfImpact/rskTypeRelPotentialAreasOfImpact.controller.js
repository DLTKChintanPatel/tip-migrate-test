// LINT_TAG 46C1546817774CA63174D19B43A7852C8EE139BF30B222FFE0952699566CCD05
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

import { openPotentialAreasOfImpactFindForm } from '../../../../../../common/potentialAreasOfImpactFindForm/potentialAreasOfImpactFindForm.controller';

class RskTypeRelPotentialAreasOfImpactController extends RskTypeController {
    constructor(rskTypeRelPotentialAreasOfImpactService, dataService, $state, rskTypeDomain, $q, $scope, $location, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelPotentialAreasOfImpact", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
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
        this.gridContainerGenericName = this.enums.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME;
        if (this.userData.menuAccessMap.RSKfrmRskType1124 && this.userData.menuAccessMap.RSKfrmRskType1124.accessType == 'E') {
            this.relationIsScreenReadOnly = false || this.domain.isFieldReadOnly;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        this.scope.$on('RSK_TYPE_RECORD_CHANGED', function(event, arg) {
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    loadGridData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        let promise = this.rskTypeRelPotentialAreasOfImpactService.getPotentialAreasOfImpactList(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskTypeAreaOfImpactData = data.potentialAreasOfImpactList.map(item => item.potAreaOfImpactName);
                this.gridConfig = this.getGridConfig();
            }
        });
        promise.then(() => {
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
                        if (data.rskTypePotAreaOfImpactRelList != null) {
                            this.gridData = data.rskTypePotAreaOfImpactRelList;
                        } else {
                            this.gridData = [];
                        }
                    }
                });
            }
        });
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.rskTypeRelPotentialAreasOfImpactService.getGridColumns(this.vari[0], this.rskTypeAreaOfImpactData);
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
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", true);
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

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data[e.dataField] = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridContainerGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridContainerGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    openGridPotentialAreasOfImpactFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#potentialAreasOfImpactQuery').modal('show');
            openPotentialAreasOfImpactFindForm(this, 'RSK', this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        angular.element('#potentialAreasOfImpactQuery').modal('show');
        openPotentialAreasOfImpactFindForm(this, 'RSK', this.selectMultipleRelation);
    }

    potentialAreasOfImpactFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            let exist = selectedRows.some(item => this.gridData.some(item2 => item2.potAreaOfImpactName == item.potAreaOfImpactName));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL'), this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then (() => {
                        this.focusOnField();
                    });
            } else {
                selectedRows.forEach(element => {
                    if (element.potAreaOfImpactName) {
                        let params = {
                            "rskTypePotAreaOfImpactRelRecord": {
                                "rskType":                    this.domain.currentSelectedRecord.type,
                                "potentialAreasOfImpactName": element.potAreaOfImpactName,
                                "businessUnit":               this.userData.businessUnit
                            }
                        };

                        this.rskTypeRelPotentialAreasOfImpactService.updateSaveRskTypePotAreaOfImpactRecord(params).then(data => {
                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
                                    .then (() => {
                                        this.focusOnField();
                                    });
                            } else {
                                if (this.isCreatingNewRelation) {
                                    angular.merge(this.selectedRelation, data.rskTypePotAreaOfImpactRelRecord);
                                    this.isCreatingNewRelation = false;
                                    this.domain.relationDataEdited = false;
                                } else {
                                    this.gridData.push(data.rskTypePotAreaOfImpactRelRecord);
                                }
                            }
                        });
                    }
                });
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":                    this.domain.currentSelectedRecord.type,
            "potentialAreasOfImpactName": null,
            "businessUnit":               this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridPotentialAreasOfImpactFindForm(this.selectedRelationIndex);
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
        getGridInstance(this.gridContainer).saveEditData().then(() => {
            if (this.selectedRelation.potentialAreasOfImpactName) {
                if (!this.isDuplicatePotentialAreaOfImpact(this.selectedRelation.potentialAreasOfImpactName)) {
                    let params = {
                        "rskTypePotAreaOfImpactRelRecord": this.selectedRelation
                    };

                    //   if (params.rskTypePotentialAreasOfImpactRelList.) {
                    this.rskTypeRelPotentialAreasOfImpactService.updateSaveRskTypePotAreaOfImpactRecord(params).then(data => {
                        if (data.message) {
                            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let index = this.gridData.indexOf(this.selectedRelation);
                            if (index != -1) {
                                this.gridData[index] = data.rskTypePotAreaOfImpactRelRecord;
                            }
                            this.isCreatingNewRelation = false;
                            this.domain.relationDataEdited = false;
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL'), this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then (() => {
                            this.focusOnField();
                        });
                }
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_RSK_POTENTIAL_AREAS_OF_IMPACT_NAME'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    isDuplicatePotentialAreaOfImpact(potentialAreasOfImpactName) {
        let listOfSamePotentialObject = this.gridData.filter(item => item.potentialAreasOfImpactName == potentialAreasOfImpactName);
        if (!listOfSamePotentialObject || listOfSamePotentialObject.length < 2) {
            return false;
        }
        return true;
    }

    focusOnField() {
        this.timeout(() => {
            let dataGrid = getGridInstance(this.gridContainer);
            dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "potentialAreasOfImpactName"));
            dataGrid.editCell(this.selectedRelationIndex, 'potentialAreasOfImpactName');
        }, 100);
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
            "rskTypePotAreaOfImpactRelRecord": this.selectedRelation
        };

        this.rskTypeRelPotentialAreasOfImpactService.deleteRskTypePotAreaOfImpactRecord(params).then(data => {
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

export default RskTypeRelPotentialAreasOfImpactController;