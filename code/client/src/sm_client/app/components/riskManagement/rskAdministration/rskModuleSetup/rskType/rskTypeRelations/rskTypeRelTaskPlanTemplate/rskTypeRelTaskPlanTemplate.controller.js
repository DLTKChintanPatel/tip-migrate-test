// LINT_TAG B58468CCADE9B595DB688B490C9E8836D6AF86350063C044B675EC6BFF5231A1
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

import { openCaTaskPlanTemplateFindForm } from '../../../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.controller';

class RskTypeRelTaskPlanTemplateController extends RskTypeController {
    constructor(rskTypeRelTaskPlanTemplateService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelTaskPlanTemplate", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.rskTypeRelTaskPlanTemplateService = rskTypeRelTaskPlanTemplateService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.gridContainer = "rskTypeRelTaskPlanTemplate";
        this.rskTypeRelTaskPlanTemplateGenericName = this.enums.RSK_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME;
        if (this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160 && this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160.accessType == 'E') {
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
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.rskTypeRelTaskPlanTemplateService.getRskTypeTaskPlanTempRelList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeTaskPlanTempRelList != null) {
                        this.gridData = data.rskTypeTaskPlanTempRelList;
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
        gridConfig.columns = self.rskTypeRelTaskPlanTemplateService.getGridColumns(this.vari[0]);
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
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("templateName", "allowEditing", true);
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
                if (col.dataField === 'templateName') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.templateName) {
                            container.append(`${options.data.templateName} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridTaskPlanTemplateFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.templateName,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridTaskPlanTemplateFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "templateName") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.templateName = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.rskTypeRelTaskPlanTemplateGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.rskTypeRelTaskPlanTemplateGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    openGridTaskPlanTemplateFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            openCaTaskPlanTemplateFindForm(this, this.selectMultipleRelation);
        }
    }

    caTaskPlanTemplateFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.templateName) {
            this.selectedRelation.templateName = selectedRow.templateName;
            this.selectedRelation.templateDesc = selectedRow.templateDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":       this.domain.currentSelectedRecord.type,
            "templateName": null,
            "templateDesc": null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridTaskPlanTemplateFindForm(this.selectedRelationIndex);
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
            "rskTypeTaskPlanTempRelRecord": this.selectedRelation,
            "isNew":                       this.isCreatingNewRelation
        };

        if (params.rskTypeTaskPlanTempRelRecord.templateName) {
            this.rskTypeRelTaskPlanTemplateService.updateSaveRskTypeTaskPlanTempRelRecord(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeTaskPlanTempRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE;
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
            "templateName": this.selectedRelation.templateName,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.rskTypeRelTaskPlanTemplateService.deleteRskTypeTaskPlanTempRelRecord(params).then(data => {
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

export default RskTypeRelTaskPlanTemplateController;