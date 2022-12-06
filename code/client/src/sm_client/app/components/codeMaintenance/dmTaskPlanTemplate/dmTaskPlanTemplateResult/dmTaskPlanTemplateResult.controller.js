// LINT_TAG 2BD8EF56965B6000B7499AFA6547E146026B1447C1D2F988F27AC077109356B5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import dmTaskPlanTemplateController from '../dmTaskPlanTemplate.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridGetSelectedRowsData,
} from '../../../grid/grid.controller';
import {
    openDmTaskCodeFindForm
} from '../../../common/dmTaskCodeFindForm/dmTaskCodeFindForm.controller';
import {
    openPersonApprovalGroupModal
} from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class dmTaskPlanTemplateResultController extends dmTaskPlanTemplateController {
    constructor(dmTaskPlanTemplateResultService, dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService, $filter) {
        super('dmTaskPlanTemplateResult', dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmTaskPlanTemplateResultService = dmTaskPlanTemplateResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.gridContainer = this.enums.DM_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME;
        this.$compile = $compile;
        this.filter = $filter;
        this.oldData = {};
        this.allAttachmentBarSettings = [];
        this.targetRow = null;
        let newDmTemplateUpper = {
            "businessUnit": this.userData.businessUnit,
            "appliesToDM":  this.domain.fromModule == 'DM' ? true : false,
            "appliesToAPQ": this.domain.fromModule == 'APQ' ? true : false,
            "appliesToCM":  this.domain.fromModule == 'CM' ? true : false,
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.changeRecordTo(newDmTemplateUpper);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;
        $scope.$on('DM_TASK_TEMPLATE_UPPER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
            if (!self.objectIsEmpty(self.domain.currentSelectedRecord) && self.objectIsEmpty(self.domain.originalRelationData[self.domain.currentSelectedRecord.templateName])) {
                self.loadData();
            } else {
                self.loadGridData();
            }
        });

        $scope.$on('CANCEL_DM_TASK_TEMPLATE_UPPER_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_DM_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.screenIsReadOnlyforBU = false;
            self.changeRecordTo(newDmTemplateUpper);
        });

        $scope.$on('DELETE_DM_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_DM_TASK_TEMPLATE_UPPER_CHANGES', (event) => {
            this.saveData();
        });
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord) && this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.templateName])) {
            this.loadData();
        } else {
            this.loadGridData();
        }
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly || this.domain.relationRecordEdited ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    isResequenceReadOnly() {
        return this.domain.screenReadOnly ||
            this.domain.newRecord ||
            this.objectIsEmpty(this.domain.currentSelectedRecord) ||
            this.domain.currentSelectedRecord.rstatus != 'A' ||
            lodash.get(this, "gridListData", []).length == 0 ||
            this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    getScreenIsReadOnlyforBu() {
        return this.domain.screenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRecord)
            || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.screenIsReadOnlyforBU = this.getScreenIsReadOnlyforBu();
            this.record = angular.copy(record);
            if (this.taskCodeAttachSettings) {
                this.taskCodeAttachSettings.isViewOnly = this.objectIsEmpty(this.domain.currentSelectedRelation)
                    || this.objectIsEmpty(this.domain.currentSelectedRecord)
                    || this.domain.currentSelectedRecord.rstatus != 'A'
                    || this.domain.recordEdited
                    || this.screenIsReadOnlyforBU;
            }
            let dataGrid = getGridInstance(this.gridContainer);
            if (dataGrid) {
                dataGrid.repaint();
            }
            this.loadGridData();
        }, 0);
    }

    valueChanged() {
        super.recordIsEdited();
        this.loadMemoAndAttachments();
    }

    validationCheck() {
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "taskTemplate": {
                ...this.record,
                "appliesToDM":  this.record.appliesToDM ? 'T' : 'F',
                "appliesToAPQ": this.record.appliesToAPQ ? 'T' : 'F',
                "appliesToCM":  this.record.appliesToCM ? 'T' : 'F',
                "rstatus":      this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":          this.domain.newRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        if (this.isNullOrEmptyString(params.taskTemplate.templateName)) {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_TASK_PLAN_TEMP;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.dmTaskPlanTemplateService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else if (data.taskTemplate) {
                let taskTemplate = angular.copy(data.taskTemplate);
                taskTemplate.appliesToDM = taskTemplate.appliesToDM == 'T' ? true : false;
                taskTemplate.appliesToAPQ = taskTemplate.appliesToAPQ == 'T' ? true : false;
                taskTemplate.appliesToCM = taskTemplate.appliesToCM == 'T' ? true : false;
                if (!params.isNew) {
                    let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = taskTemplate;
                    }
                    if (angular.equals(this.domain.currentUpperGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentUpperGridResults[this.domain.currentRecordIndex] = taskTemplate;
                    }
                    this.domain.currentSelectedRecord = taskTemplate;
                    this.record = taskTemplate;
                } else {
                    this.record = data.taskTemplate;
                    this.domain.originalGridData.push(this.record);
                    this.domain.currentUpperGridResults.push(this.record);
                    this.domain.currentRecordIndex = this.domain.currentUpperGridResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.currentUpperGridResults[this.domain.currentRecordIndex];
                    this.screenIsReadOnlyforBU = this.getScreenIsReadOnlyforBu();
                }
                this.clearDomainFlags();
            }
        });
    }

    loadAttachmentSettings() {
        this.timeout(() => {
            this.taskCodeAttachSettings = {
                "isViewOnly":          this.objectIsEmpty(this.domain.currentSelectedRelation) || this.domain.currentSelectedRecord.rstatus != 'A'  || this.domain.recordEdited  || this.screenIsReadOnlyforBU,
                "moduleType":          'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.domain.currentSelectedRelation.businessUnit,
                "attachmentGrp":       this.domain.currentSelectedRelation.attachGrpTaskPlan,
                "viewingDoc":          false,
                "isNotLegacy":         true
            };
            this.setupAttachBars(this.taskCodeAttachSettings);
            this.allAttachmentBarSettings = [ this.taskCodeAttachSettings ];
        }, 0);
    }

    saveAttachments(grp) {
        let row = this.domain.currentSelectedRelation;
        if (this.targetRow) {
            row = this.targetRow;
        }
        this.loadOldData();
        row.attachGrpTaskPlan = grp;
        this.domain.relationRecordEdited = true;
    }

    // -------------------------------------- Relation ----------------------------------------------------------------------------

    loadData() {
        let params = {
            "templateULSN": this.domain.currentSelectedRecord.templateULSN,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dmTaskPlanTemplateResultService.getTaskTemplateLowerList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = data.lowerTemplateList ? data.lowerTemplateList : [];
                this.domain.currentSelectedRelation = {};
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.templateText = "";
        this.loadedMtsn = -1;
        this.editorPrepared = false;
        this.gridListData = [];
        this.currentRelationGridResults = [];
        if (this.record && !this.objectIsEmpty(this.domain.originalRelationData[this.record.templateULSN])) {
            this.gridListData = angular.copy(this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN]);
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
            "paginate": false
        });
        let index = this.gridListData.findIndex(row => row.taskCode == this.domain.currentSelectedRelation.taskCode);
        this.domain.currentSelectedRelation = index > -1 ? this.gridListData[index] : this.gridListData[0];
        this.domain.currentSelectedRelation = this.domain.currentSelectedRelation ? this.domain.currentSelectedRelation : {};
        this.changeSelectedRow();
        this.loadMemoAndAttachments();
        this.gridConfig = this.getTaskTemplateLowerGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        if (dataGrid) {
            dataGrid.selectRows(this.domain.currentSelectedRelation, false);
        }
        this.loadMemoAndAttachments();
    }

    getTaskTemplateLowerGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        let columns = this.dmTaskPlanTemplateResultService.getListGridColumns(this.vari[0], this);
        columns = self.getFilteredColumns(columns);
        gridConfig.columns = columns;

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.isFieldReadOnly(),
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.gridListData.length > 0) {
                let lastSelectedRow = self.domain.currentSelectedRelation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.rowData = e.component.getSelectedRowsData(0)[0];
                    if (self.rowData) {
                        this.domain.currentSelectedRelation = self.rowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = (dataGrid.getDataSource()) ? dataGrid.getDataSource().sort() : null;

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRelationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRelationGridResults = items;
                            if (!self.firstLoad) {
                                self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let data = e.data;
                if (!this.domain.relationRecordEdited) {
                    this.domain.currentSelectedRelation = data;
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onFocusedCellChanged = (e) => {
            $log.info('onFocusedCellChanged');
            if (e.column.dataField != 'taskCode') {
                this.taskCodeEditInProgress = false;
            }
        };
        gridConfig.onEditingStart = (row) => {
            $log.info('onEditingStart');
            if (row.column && row.column.dataField == 'taskCode') {
                this.taskCodeEditInProgress = true;
            } else {
                this.taskCodeEditInProgress = false;
            }
            if (this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.taskCode != this.domain.currentSelectedRelation.taskCode && this.domain.relationRecordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else if (this.screenIsReadOnlyforBU) {
                row.cancel = true;
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] ? this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] : [];
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN].forEach(relation => {
                    if (relation.templateLLSN == this.domain.currentSelectedRelation.templateLLSN) {
                        this.oldData = angular.copy(relation);
                    }
                });
                row.cancel = false;
            }
        };
        gridConfig.onCellClick = (row) => {
            if (row.data != this.domain.currentSelectedRelation && this.domain.relationRecordEdited) {
                row.component.selectRows(this.domain.currentSelectedRelation, false);
                row.cancel = true;
            } else if (this.screenIsReadOnlyforBU) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                if (row.rowType == 'data' && row.column.dataField == 'assignTo') {
                    row.component.columnOption("assignTo", "allowEditing",
                        (row.data.header == 'F' || self.domain.fromModule == "CM"));
                }
                this.domain.currentSelectedRelation = row.data;
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] ? this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] : [];
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN].forEach(relation => {
                    if (relation.templateLLSN == this.domain.currentSelectedRelation.templateLLSN) {
                        this.oldData = angular.copy(relation);
                    }
                });
                this.changeSelectedRow();
                row.cancel = false;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // if (e.dataField == "taskCode") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         e.row.data.taskCode = args.value;
            //         this.domain.relationRecordEdited = true;
            //         this.refreshDataGrid();
            //     };
            // }
            if (e.dataField == "taskSequence") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.taskSequence = args.value;
                    this.domain.relationRecordEdited = true;
                    this.refreshDataGrid();
                };
            }
            // if (e.dataField == "assignTo") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         e.row.data.assignTo = args.value;
            //         this.domain.relationRecordEdited = true;
            //         this.refreshDataGrid();
            //     };
            // }
        };

        gridConfig.onRowUpdated = (e) => {
            this.domain.relationRecordEdited = true;
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'taskCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.taskCode) {
                            container.append(`${options.data.taskCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.screenIsReadOnlyforBU
                            && (!self.objectIsEmpty(self.domain.currentSelectedRelation)
                                && !self.objectIsEmpty(self.domain.currentSelectedRecord)
                                && self.domain.currentSelectedRecord.rstatus == 'A')) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDmTaskCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        if (!self.screenIsReadOnlyforBU
                            && (!self.objectIsEmpty(self.domain.currentSelectedRelation)
                                && !self.objectIsEmpty(self.domain.currentSelectedRecord)
                                && self.domain.currentSelectedRecord.rstatus == 'A')) {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.taskCode,
                                    "inputAttr": {
                                        'style': "text-transform: uppercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value);
                                        self.domain.relationRecordEdited = true;
                                        options.data.taskCode = e.value.toUpperCase();
                                        self.refreshDataGrid();
                                        self.findDmTaskCodes(options.data.taskCode);
                                    }
                                });
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:20px; padding-right:6px" ng-click = ""vm.openDmTaskCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        } else {
                            cellElement.append(`${""} `);
                        }
                    };
                }
                if (col.dataField === 'assignTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assignTo) {
                            container.append(`${options.data.assignTo} `);
                        } else {
                            container.append(`${""} `);
                        }

                        if (options.data.header == "F" || self.domain.fromModule == "CM") {
                            container.removeClass('readonly');
                        } else {
                            container.addClass('readonly');
                        }

                        if (options.data.businessUnit == self.userData.businessUnit
                            && (!self.objectIsEmpty(self.domain.currentSelectedRelation)
                                && !self.objectIsEmpty(self.domain.currentSelectedRecord)
                                && self.domain.currentSelectedRecord.rstatus == 'A')
                            && !self.screenIsReadOnlyforBU) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div class="col-sm-9">')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.assignTo,
                                "inputAttr": {
                                    //'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.domain.relationRecordEdited = true;
                                    self.refreshDataGrid();
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit
                            && (!self.objectIsEmpty(self.domain.currentSelectedRelation)
                                && !self.objectIsEmpty(self.domain.currentSelectedRecord)
                                && self.domain.currentSelectedRecord.rstatus == 'A')
                            && !self.screenIsReadOnlyforBU) {
                            let template = "";
                            template += `<div class="col-sm-2"><i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                            template += `</i></div>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onSelectionChanged = ( e ) => {
            e.component.saveEditData().then(() => {
                if (self.domain.relationRecordEdited) {
                    e.component.selectRows(self.domain.currentSelectedRelation, false);
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getFilteredColumns(columns) {
        if (this.domain.fromModule == 'CM') {
            let removableColumns = [
                "header",
                "taskCompletion",
            ];

            removableColumns.forEach(column => {
                let index = columns.findIndex(item => item.dataField == column);
                if (index > -1) {
                    columns.splice(index, 1);
                }
            });
        }
        return columns;
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.refresh();
    }

    canInsert() {
        return this.isRelAddEditDelCommonAllowed()
            && !this.domain.relationRecordEdited;
    }

    canDelete() {
        return this.isRelAddEditDelCommonAllowed()
            && !this.domain.relationRecordEdited
            && !this.objectIsEmpty(this.domain.currentSelectedRelation);
    }

    canEditMemo() {
        return this.isRelAddEditDelCommonAllowed()
            && !this.objectIsEmpty(this.domain.currentSelectedRelation);
    }

    isRelAddEditDelCommonAllowed() {
        return !this.screenIsReadOnlyforBU
            && !this.domain.recordEdited
            && !this.objectIsEmpty(this.domain.currentSelectedRecord)
            && this.domain.currentSelectedRecord.rstatus == 'A'
            && this.domain.currentSelectedRecord.businessUnit;
    }

    updateText() {
        this.domain.relationRecordEdited = true;
    }

    canSaveOrCancel() {
        return this.domain.relationRecordEdited;
    }

    openPersonApprovalGroupModal(rowIndex) {
        if (this.domain.recordEdited || (this.domain.fromModule == "APQ"
            && this.domain.currentRelationGridResults[rowIndex].header == 'T')) {
            return;
        }
        if (!this.domain.relationRecordEdited || this.domain.currentSelectedRelation == this.domain.currentRelationGridResults[rowIndex]) {
            angular.element("#findAssigneeModel").modal('show');
            openPersonApprovalGroupModal(this, 'DM_VOID_DOCUMENT');
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[rowIndex];
            this.loadOldData();
        }
    }

    approvalGroupFindFormGridClickOK(data) {
        this.domain.currentSelectedRelation.assignTo = data;
        this.domain.relationRecordEdited = true;
    }

    openInsertMultiple() {
        angular.element("#dmTaskCodeQuery").modal('show');
        this.insertMultiple = true;
        openDmTaskCodeFindForm(this, true, this.domain.fromModule);
    }

    dmTaskCodeFindFormGridClickOK(data) {
        angular.element("#dmTaskCodeQuery").modal('hide');
        if (this.insertMultiple && this.isValidForMultipleInsert(data)) {
            this.insertMultiple = false;
            this.prepareMultiSelectDataForSaving(data);
        } else {
            this.domain.currentSelectedRelation.taskCode = data[0].taskCode;
            this.domain.currentSelectedRelation.taskDesc = data[0].taskDesc;
            this.domain.currentSelectedRelation.header = data[0].header;
            this.domain.currentSelectedRelation.origBusinessUnit = data[0].businessUnit;
            if (data[0].attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = data[0].businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = data[0].attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.domain.currentSelectedRelation.attachGrpTaskPlan ? this.domain.currentSelectedRelation.attachGrpTaskPlan : 0;
                this.dataService.copyAttachments( copyAttachmentsDTO ).then( result => {
                    this.domain.currentSelectedRelation.attachGrpTaskPlan = result.data;
                } );
            }
            this.domain.relationRecordEdited = true;
            this.loadMemoAndAttachments();
            this.findFormMtsn = data[0].taskPlanMtsn;
            this.findFormBusinessUnit = data[0].businessUnit;
            if (this.templateText == "" || this.templateText == null || this.templateText == undefined) {
                this.replaceText();
            } else {
                this.warningForAppendOrReplace();
            }
        }
    }

    warningForAppendOrReplace() {
        angular.element('#dmWarningMemo').modal('show');
    }

    replaceText() {
        this.getMemoText(this.findFormMtsn, this.findFormBusinessUnit).then(text => {
            this.timeout(()=>{
                this.templateText = text;
                this.domain.relationRecordEdited = true;
                angular.element('#dmWarningMemo').modal('hide');
            }, 0);
        });
    }

    appendText() {
        this.getMemoText(this.findFormMtsn, this.findFormBusinessUnit).then(text => {
            this.timeout(()=>{
                this.templateText += '<br/>' + text;
                this.domain.relationRecordEdited = true;
                angular.element('#dmWarningMemo').modal('hide');
            }, 0);
        });
    }

    loadOldData() {
        this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN].forEach(row => {
            if (row.templateLLSN == this.domain.currentSelectedRelation.templateLLSN) {
                this.oldData = angular.copy(row);
            }
        });
    }

    openDmTaskCodeFindForm(rowIndex) {
        if (this.domain.recordEdited) {
            return;
        }
        this.insertMultiple = false;
        if (!this.domain.relationRecordEdited || this.domain.currentSelectedRelation == this.domain.currentRelationGridResults[rowIndex]) {
            angular.element("#dmTaskCodeQuery").modal('show');
            openDmTaskCodeFindForm(this, false, this.domain.fromModule);
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[rowIndex];
            this.loadOldData();
            this.changeSelectedRow();
        }
    }

    prepareMultiSelectDataForSaving(data) {
        var promiseList = [];
        let self = this;
        data.forEach( function (recordData ) {
            if (recordData.attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = recordData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = recordData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.dataService.copyAttachments( copyAttachmentsDTO ).then( result => {
                    recordData.attachGrpTaskPlan = result.data;
                });
                promiseList.push(promise);
            }
        });
        Promise.all( promiseList ).then( function () {
            self.dmTaskInsertMultiple(data);
        } );
    }

    dmTaskInsertMultiple(relationList) {
        let row = this.getSelectedRow();
        let lastSequence = 0;
        let isRelationListUpdated = false;
        if (row) {
            lastSequence = row.taskSequence;
            // updateTrailingRows adds 1 to the trailingSequence
            let trailingSequence = lastSequence + relationList.length;
            this.updateTrailingRows(lastSequence, trailingSequence);
            isRelationListUpdated = true;
        }
        let taskSequence = lastSequence + 1;
        relationList = relationList.map(row => {
            row.taskCode = row.taskCode;
            row.templateULSN = this.domain.currentSelectedRecord.templateULSN;
            row.businessUnit = this.userData.businessUnit;
            row.taskSequence = taskSequence++;
            return row;
        });
        relationList.forEach(row => {
            row.dateModified = null;
        });
        let newSelectedTaskCode = relationList[0].taskCode;
        if (isRelationListUpdated) {
            relationList.push(...this.updatedRelations);
        }
        let params = {
            "lowerTemplateList": relationList,
            "isNew":             true,
            "multipleInsert":    true,
            "businessUnit":      this.userData.businessUnit
        };
        this.dmTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                this.checkForWarnings(data);
                if (data.lowerTemplateList && data.lowerTemplateList.length) {
                    this.domain.currentRelationGridResults = data.lowerTemplateList;
                    this.gridListData = data.lowerTemplateList;
                    let selectedRelation = data.lowerTemplateList.filter(row => row.taskCode == newSelectedTaskCode);
                    if (!this.isNullOrEmpty(selectedRelation) && selectedRelation.length > 0) {
                        this.domain.currentSelectedRelation = selectedRelation[0];
                    } else {
                        this.domain.currentSelectedRelation = data.lowerTemplateList[0];
                    }
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.gridListData.slice(),
                    "paginate": false
                });
                this.updatedRelations = [];
                this.clearDomainFlags();
                this.changeSelectedRow();
            }
        });
    }

    clickResequence() {
        this.messageDialogBoxService.show(this.getVariMessage('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.resequence();
            }
        });
    }

    resequence() {
        let unSortedList = angular.copy(this.gridListData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        this.updatedRelations = [];
        this.isResequencing = true;
        for (let i = 0; i < sortedList.length; i++) {
            let isCurrentSelectedRelation = lodash.isEqual(sortedList[i], this.domain.currentSelectedRelation);
            sortedList[i].taskSequence = i + 1;
            if (!this.domain.newRecord || !isCurrentSelectedRelation) {
                sortedList[i].isUpdating = "T";
                this.updatedRelations.push(sortedList[i]);
            }
        }
        this.gridListData = angular.copy(sortedList);
        this.saveChanges();
    }

    checkForWarnings(data) {
        if (data.isDuplicate) {
            this.showWarningMessage('A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER');
            return false;
        }
        return true;
    }

    createNewRelation() {
        let row = this.getSelectedRow();
        let lastSequence = 0;
        if (row) {
            lastSequence = row.taskSequence;
            // updateTrailingRows adds 1 to the trailingSequence
            let trailingSequence = lastSequence + 1;
            this.updateTrailingRows(lastSequence, trailingSequence);
        }

        let newRecord = {
            "templateULSN": this.domain.currentSelectedRecord.templateULSN,
            "businessUnit": this.userData.businessUnit,
            "taskSequence": lastSequence + 1,
        };
        this.gridListData.push(newRecord);
        this.domain.currentRelationGridResults.push(newRecord);
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
            "paginate": false
        });
        this.domain.currentSelectedRelation = newRecord;
        this.changeSelectedRow();
        this.domain.relationRecordEdited = true;
        this.domain.newRecord = true;
        this.refreshDataGrid();
    }

    getSelectedRow() {
        let row = gridGetSelectedRowsData(this.gridContainer);
        return row;
    }

    updateTrailingRows(lastSequence, trailingSequence) {
        this.updatedRelations = [];
        for (let dataIndex = 0; dataIndex < this.gridListData.length; dataIndex++) {
            if (this.gridListData[dataIndex].taskSequence > lastSequence) {
                this.gridListData[dataIndex].taskSequence = ++trailingSequence;
                this.gridListData[dataIndex].isUpdating = "T";
                this.updatedRelations.push(this.gridListData[dataIndex]);
            }
        }
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "lowerTemplateList": [ this.domain.currentSelectedRelation ],
            "isDeleting":        true,
            "businessUnit":      this.userData.businessUnit
        };
        let templateLLSN = this.domain.currentSelectedRelation.templateLLSN;
        this.dmTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
            if ( data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentRelationGridResults = this.domain.currentRelationGridResults.filter(row => row.templateLLSN != templateLLSN);
                this.gridListData = this.gridListData.filter(row => row.templateLLSN != templateLLSN);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                this.cancelChanges();
            }
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            if (this.domain.newRecord) {
                this.domain.currentSelectedRelation = {};
            } else {
                this.domain.currentSelectedRelation = angular.copy(this.oldData);
            }
            this.editorPrepared = false;
            this.loadedMtsn = -1;
            this.clearDomainFlags();
            this.loadGridData();
        });
    }

    saveChanges() {
        let gridInstance = getGridInstance(this.gridContainer);
        if  (gridInstance) {
            gridInstance.saveEditData().then( () => {
                saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
                    let relations = [ this.domain.currentSelectedRelation ];
                    let newSelectedTaskCode = this.domain.currentSelectedRelation.taskCode;
                    if (this.domain.newRecord && lodash.get(this, "updatedRelations", []).length > 0) {
                        relations.push(...this.updatedRelations);
                    } else if (this.isResequencing) {
                        relations = this.updatedRelations;
                    }
                    this.isResequencing = false;
                    let params = {
                        "lowerTemplateList": relations,
                        "isNew":             this.domain.newRecord ? true : false,
                        "businessUnit":      this.userData.businessUnit,
                        "appliesTo":         this.domain.fromModule
                    };

                    params.lowerTemplateList[0].taskCode = params.lowerTemplateList[0].taskCode.toUpperCase();

                    if (this.templateText != this.originalTemplateText) {
                        params.templateText = this.templateText;
                        params.templateTextUpdated = true;
                    }

                    this.dmTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                    let rowIndex = gridInstance.getRowIndexByKey(this.domain.currentSelectedRelation);
                                    if (rowIndex != -1) {
                                        gridInstance.editRow(rowIndex);
                                        if (message == 'INVALID_TASK_CODE') {
                                            gridInstance.focus(gridInstance.getCellElement(rowIndex, 'taskCode'));
                                            gridInstance.editCell(rowIndex, 'taskCode');
                                        } else if (message == 'A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER' && this.domain.currentSelectedRelation.header != 'T') {
                                            gridInstance.focus(gridInstance.getCellElement(rowIndex, 'taskCode'));
                                            gridInstance.editCell(rowIndex, 'taskCode');
                                        }
                                    }
                                }
                            });
                        } else {
                            if (data.lowerTemplateList && data.lowerTemplateList.length) {
                                this.domain.currentRelationGridResults = data.lowerTemplateList;
                                this.gridListData = data.lowerTemplateList;
                                let selectedRelation = data.lowerTemplateList.filter(row => row.taskCode == newSelectedTaskCode);
                                if (!this.isNullOrEmpty(selectedRelation) && selectedRelation.length > 0) {
                                    this.domain.currentSelectedRelation = selectedRelation[0];
                                } else {
                                    this.domain.currentSelectedRelation = data.lowerTemplateList[0];
                                }
                                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                                this.mapSource = new DevExpress.data.DataSource({
                                    "store":    this.gridListData.slice(),
                                    "paginate": false
                                });
                                this.updatedRelations = [];
                                this.clearDomainFlags();
                                this.changeSelectedRow();
                            }
                        }
                    });
                });
            });
        }
    }

    loadTaskPlanText(mtsn, taskCode) {
        if (mtsn == this.loadedMtsn) {
            return;
        }
        this.getMemoText(mtsn, this.domain.currentSelectedRelation.businessUnit).then(text => {
            if (taskCode == this.domain.currentSelectedRelation.taskCode) {
                this.originalTemplateText = text;
                this.templateText = text;
                this.loadedMtsn = mtsn;
            }
        });
    }

    getMemoText(mtsn, businessUnit) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRelation) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.dmTaskPlanTemplateResultService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.getVariMessage(data.message));
                        } else {
                            res(data.text);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    loadMemoAndAttachments() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRelation)) {
            this.loadTaskPlanText(this.domain.currentSelectedRelation.taskPlanMtsn, this.domain.currentSelectedRelation.taskCode);
        }
        this.loadAttachmentSettings();
    }

    // Grid Navigation
    prevRecord() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        if (this.domain.currentRelationGridResults && this.domain.currentRelationGridResults.length > 1 && index > 0) {
            index--;
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[index];
            this.changeSelectedRow();
        }
    }

    nextRecord() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        if (this.domain.currentRelationGridResults && this.domain.currentRelationGridResults.length > 1 && index < this.domain.currentRelationGridResults.length - 1) {
            index++;
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[index];
            this.changeSelectedRow();
        }
    }

    firstRecord() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        if (this.domain.currentRelationGridResults && this.domain.currentRelationGridResults.length > 1) {
            index = 0;
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[index];
            this.changeSelectedRow();
        }
    }

    lastRecord() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        if (this.domain.currentRelationGridResults && this.domain.currentRelationGridResults.length > 1) {
            index = this.domain.currentRelationGridResults.length - 1;
            this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[index];
            this.changeSelectedRow();
        }
    }

    allowNext() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentRelationGridResults.length && index != this.domain.currentRelationGridResults.length - 1 && index >= 0;
    }

    allowPrev() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentRelationGridResults.length && index > 0;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateText();
                }
            });
        };
        editorConfig.readOnly = '!vm.canEditMemo()';
        editorConfig.bindingOptions = {
            "value":    'vm.templateText',
            "readOnly": '!vm.canEditMemo()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    findDmTaskCodes(taskCode) {
        this.taskCodeListGridData = [];
        let params = {
            "taskCode":     taskCode,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fromModule == 'APQ') {
            params.appliesToAPQ = 'T';
        }
        if (this.domain.fromModule == 'DM') {
            params.appliesToDM = 'T';
        }
        this.dataService.getMDTaskCode(params).then(data => {
            if (!data.data.message && data.data.dmTaskCodeList && data.data.dmTaskCodeList.length > 0) {
                this.dmTaskCodeFindFormGridClickOK(data.data.dmTaskCodeList);
            }
        });
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        // let exist = relationList.some(item => this.gridListData.some(item2 => item2.taskCode == item.taskCode));
        // if (exist) {
        //     let warningMessage = this.vari[0].A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER;
        //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return false;
        // }

        return true;
    }
}

export default dmTaskPlanTemplateResultController;
