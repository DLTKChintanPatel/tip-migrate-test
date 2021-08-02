// LINT_TAG 9031E92B3013A18BFF5205D3BBB45491F34928E06B1736DC70973D2BBD620D64
'use strict';

import $log from 'hlog';
import FmeTypeController from '../../fmeType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
} from './../../../../../../grid/grid.controller';

import { openTaskPlanTemplateFindForm } from '../../../../../../common/taskPlanTemplateFindForm/taskPlanTemplateFindForm.controller';

class FmeTypeRelTaskPlanTemplateController extends FmeTypeController {
    constructor(fmeTypeRelTaskPlanTemplateService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, $compile, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeRelTaskPlanTemplate", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.$compile = $compile;
        this.fmeTypeRelTaskPlanTemplateService = fmeTypeRelTaskPlanTemplateService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.currentRelationGridResults = [];
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.isFilteredOrSorted = false;
        this.findFormLoaded = {};
        this.selectMultipleRelation = false;
        this.gridContainer = this.enums.FME_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER;
        this.fmeTypeRelTaskPlanTemplateGenericName = this.enums.FME_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME;
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
        this.createMapSource();
        this.loadGridData();

        this.scope.$on('FME_TYPE_RECORD_CHANGED', (event, arg) => {
            this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
            this.loadGridData();
        });
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.fmeTypeRelTaskPlanTemplateService.getFmeTypeTaskPlanTempRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeTaskPlanTempRelList != null) {
                        this.gridData = data.fmeTypeTaskPlanTempRelList;
                    } else {
                        this.gridData = [];
                    }
                    this.createMapSource();
                }
            });
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridData.slice(),
            "paginate": false
        });
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.fmeTypeRelTaskPlanTemplateService.getGridColumns(this.vari[0]);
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
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    let rowData = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        self.setRecord(rowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentRelationGridResults = self.mapSource.store()._array.slice();
                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load().done(function(items) {
                        self.domain.currentRelationGridResults = items;
                        if (!self.firstLoad) {
                            self.domain.currentGridResults = items;
                            let oldSelectedRelationIndex = self.selectedRelationIndex;
                            let oldSelectedRelation = self.selectedRelation;
                            self.selectedRelationIndex = self.currentRelationGridResults.indexOf(self.domain.currentSelectedRecord);
                            if (self.selectedRelationIndex < 0) {
                                self.selectedRelationIndex = 0;
                                self.selectedRelation = null;
                            } else {
                                self.selectedRelation = self.currentRelationGridResults[self.selectedRelationIndex];
                                if (oldSelectedRelationIndex != oldCurrentRecordIndex || self.domain.currentSelectedRecord != oldSelectedRelation) {
                                    self.changeSelectedRow();
                                }
                            }
                        } else {
                            self.firstLoad = false;
                        }
                    });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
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

        gridConfig.onSelectionChanged = (e) => {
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
            let index = self.gridData.indexOf(e.data);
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
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openTaskPlanTemplateFindForm(${options.rowIndex})"></i>`)(self.scope));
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openTaskPlanTemplateFindForm(${options.rowIndex})">`;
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
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.fmeTypeRelTaskPlanTemplateGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.fmeTypeRelTaskPlanTemplateGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    isDeleteDisabled () {
        return this.disableDeleteButton || !this.selectedRelation || Object.keys(this.selectedRelation).length == 0;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.selectedRelation, false);
        this.scrollToSelectedListRow(dataGrid, this.selectedRelationIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    openTaskPlanTemplateFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.findFormLoaded.taskPlanTemplateFindForm = true;
            this.timeout(() => {
                openTaskPlanTemplateFindForm(this, this.selectMultipleRelation, 'FME');
            }, 0);
        }
    }

    taskPlanTemplateFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.length > 0) {
            this.selectedRelation.templateName = selectedRow[0].templateName;
            this.selectedRelation.templateDesc = selectedRow[0].templateDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "fmeType":      this.domain.currentSelectedRecord.type,
            "templateName": null,
            "templateDesc": null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.createMapSource();
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openTaskPlanTemplateFindForm(this.selectedRelationIndex);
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
        this.createMapSource();
    }

    saveRelationChanges() {
        let params = {
            "fmeTypeTaskPlanTempRelRecord": this.selectedRelation
        };

        if (params.fmeTypeTaskPlanTempRelRecord.templateName) {
            this.fmeTypeRelTaskPlanTemplateService.updateSaveFmeTypeTaskPlanTempRelRecord(params).then(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                let dataGrid = getGridInstance(this.gridContainer);
                                dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "templateName"));
                            }, 100);
                        });
                    }
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.fmeTypeTaskPlanTempRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                    this.createMapSource();
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "templateName"));
                }, 0);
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
            "fmeTypeTaskPlanTempRelRecord": this.selectedRelation
        };
        this.fmeTypeRelTaskPlanTemplateService.deleteFmeTypeTaskPlanTempRelRecord(params).then(data => {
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
        this.createMapSource();
    }
}

export default FmeTypeRelTaskPlanTemplateController;