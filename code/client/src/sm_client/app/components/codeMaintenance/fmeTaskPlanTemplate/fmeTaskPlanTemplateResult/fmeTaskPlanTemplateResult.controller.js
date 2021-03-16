// LINT_TAG 8FAD3608CC5B622F6138E229D506D7D787F996F827BA95EDBE9B867C1BAF2FEA
'use strict';
import $log from 'hlog';
import fmeTaskPlanTemplateController from '../fmeTaskPlanTemplate.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
} from '../../../grid/grid.controller';
import {
    openFmeTaskCodeFindForm
} from '../../../common/fmeTaskCodeFindForm/fmeTaskCodeFindForm.controller';
import {
    openPersonApprovalGroupModal
} from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class fmeTaskPlanTemplateResultController extends fmeTaskPlanTemplateController {
    constructor(fmeTaskPlanTemplateResultService, fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, $compile, $filter, messageDialogBoxService) {
        super('fmeTaskPlanTemplateResult', fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.fmeTaskPlanTemplateResultService = fmeTaskPlanTemplateResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.filter = $filter;
        this.gridContainer = this.enums.FME_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER;
        this.genericName = this.enums.FME_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME;
        this.$compile = $compile;
        this.findFormLoaded = {};
        this.oldData = {};
        this.isFilteredOrSorted = false;
        let newFmeTemplateUpper = {
            "businessUnit": this.userData.businessUnit,
            "appliesToFME": this.domain.fromModule == 'FME' ? true : false
        };

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.changeRecordTo(angular.copy(newFmeTemplateUpper));
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;

        $scope.$on('FME_TASK_TEMPLATE_UPPER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
            if (!self.objectIsEmpty(self.domain.currentSelectedRecord) && self.objectIsEmpty(self.domain.originalRelationData[self.domain.currentSelectedRecord.templateName])) {
                self.loadData();
            } else {
                self.loadGridData();
            }
        });

        $scope.$on('CANCEL_FME_TASK_TEMPLATE_UPPER_CHANGES', function () {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CREATE_FME_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = false;
            self.changeRecordTo(angular.copy(newFmeTemplateUpper));
        });

        $scope.$on('DELETE_FME_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('SAVE_FME_TASK_TEMPLATE_UPPER_CHANGES', (event) => {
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

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            this.loadGridData();
        }, 0);
    }

    valueChanged() {
        super.recordIsEdited();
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
                "appliesToFME": this.record.appliesToFME ? 'T' : 'F',
                "rstatus":      this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.fmeTaskPlanTemplateService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.taskTemplate) {
                let taskTemplate = angular.copy(data.taskTemplate);
                taskTemplate.appliesToFME = taskTemplate.appliesToFME == 'T' ? true : false;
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
                }
                this.clearDomainFlags();
            }
        });
    }

    // -------------------------------------- Relation ----------------------------------------------------------------------------

    loadData() {
        let params = {
            "templateULSN": this.domain.currentSelectedRecord.templateULSN,
            "businessUnit": this.userData.businessUnit
        };
        this.fmeTaskPlanTemplateResultService.getTaskTemplateLowerList(params).then(data => {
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
        this.domain.currentSelectedRelation = this.gridListData[0] ? this.gridListData[0] : {};
        this.changeSelectedRow();
        this.loadMemoAndAttachments();
        this.gridConfig = this.getTaskTemplateLowerGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        if (dataGrid) {
            dataGrid.selectRows(this.domain.currentSelectedRelation, false);
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation));
        }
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

    getTaskTemplateLowerGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.fmeTaskPlanTemplateResultService.getListGridColumns(this.vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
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

                self.domain.currentRelationGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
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
            self.initDragging( e.element, self );
        };
        gridConfig.onRowClick = (e) => {
            let data = e.data;
            if (!this.domain.relationRecordEdited) {
                this.domain.currentSelectedRelation = data;
            }
            this.changeSelectedRow();
        };

        gridConfig.onEditingStart = (row) => {
            if (this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.taskCode != this.domain.currentSelectedRelation.taskCode && this.domain.relationRecordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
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
            if (row.data.taskCode != this.domain.currentSelectedRelation.taskCode && this.domain.relationRecordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else if (row.rowType == 'data' && row.column.dataField == 'assignTo') {
                row.component.columnOption("assignTo", "allowEditing", row.data.header == 'F');
            } else {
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
            // if (e.dataField == "taskSequence") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         e.row.data.taskSequence = args.value;
            //         this.domain.relationRecordEdited = true;
            //         this.refreshDataGrid();
            //     };
            // }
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
                if (col.dataField === 'assignTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assignTo) {
                            container.append(`${options.data.assignTo} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.assignTo,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    this.domain.relationRecordEdited = true;
                                    this.refreshDataGrid();
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.refresh();
    }

    canInsert() {
        return !this.domain.screenReadOnly && !this.domain.relationRecordEdited && !this.domain.recordEdited && !this.objectIsEmpty(this.domain.currentSelectedRecord);
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.domain.relationRecordEdited && !this.domain.recordEdited && this.domain.currentSelectedRelation && this.domain.currentSelectedRelation.businessUnit == this.userData.businessUnit;
    }

    canEditMemo() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && this.domain.currentSelectedRelation && this.domain.currentSelectedRelation.businessUnit == this.userData.businessUnit;
    }

    updateText() {
        this.domain.relationRecordEdited = true;
    }

    canSaveOrCancel() {
        return this.domain.relationRecordEdited;
    }

    openPersonApprovalGroupModal(rowIndex) {
        if (this.domain.recordEdited || this.domain.currentRelationGridResults[rowIndex].header == 'T') {
            return;
        }
        if (!this.domain.relationRecordEdited || this.domain.currentSelectedRelation == this.domain.currentRelationGridResults[rowIndex]) {
            this.findFormLoaded.reassigneeFindForm = true;
            this.timeout(() => {
                angular.element("#findAssigneeModel").modal('show');
                openPersonApprovalGroupModal(this, 'FME_VOID_DOCUMENT');
                this.domain.currentSelectedRelation = this.domain.currentRelationGridResults[rowIndex];
                this.loadOldData();
            }, 0);
        }
    }

    approvalGroupFindFormGridClickOK(data) {
        this.domain.currentSelectedRelation.assignTo = data;
        this.domain.relationRecordEdited = true;
    }

    loadOldData() {
        this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN].forEach(row => {
            if (row.templateLLSN == this.domain.currentSelectedRelation.templateLLSN) {
                this.oldData = angular.copy(row);
            }
        });
    }

    createNewRelation() {
        let newRecord = {
            "templateULSN": this.domain.currentSelectedRecord.templateULSN,
            "businessUnit": this.userData.businessUnit,
            "taskSequence": 1,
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
        this.fmeTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
            if ( data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentRelationGridResults = this.domain.currentRelationGridResults.filter(row => row.templateLLSN != templateLLSN);
                this.gridListData = this.gridListData.filter(row => row.templateLLSN != templateLLSN);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                this.resequence();
                this.cancelChanges();
            }
        });
    }

    cancelChanges() {
        if (this.domain.newRecord) {
            this.domain.currentSelectedRelation = {};
        } else {
            this.domain.currentSelectedRelation = angular.copy(this.oldData);
        }
        this.editorPrepared = false;
        this.loadedMtsn = -1;
        this.clearDomainFlags();
        this.loadGridData();
    }

    saveChanges() {
        let params = {
            "lowerTemplateList": [ this.domain.currentSelectedRelation ],
            "isNew":             this.domain.newRecord ? true : false,
            "businessUnit":      this.userData.businessUnit,
            "appliesTo":         this.domain.fromModule
        };

        this.fmeTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.lowerTemplateList && data.lowerTemplateList.length) {
                    if (params.isNew == true) {
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN].push(angular.copy(data.lowerTemplateList[0]));
                    } else {
                        let index = this.gridListData.indexOf(this.domain.currentSelectedRelation);
                        if (index >= 0) {
                            this.gridListData.splice(index, 1, data.lowerTemplateList[0]);
                        }
                        index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
                        if (index >= 0) {
                            this.domain.currentRelationGridResults.splice(index, 1, data.lowerTemplateList[0]);
                        }
                        this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                        this.domain.currentSelectedRelation = data.lowerTemplateList[0];
                    }
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.gridListData.slice(),
                        "paginate": false
                    });
                    this.clearDomainFlags();
                    this.timeout(() => {
                        this.changeSelectedRow();
                    });
                }
            }
        });
    }

    // clickResequence() {
    //     this.messageDialogBoxService.show(this.getVariMessage('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
    //         if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //             this.resequence();
    //         }
    //     });
    // }

    resequence() {
        let unSortedList = angular.copy(this.gridListData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.gridListData = angular.copy(sortedList);
        this.domain.currentRelationGridResults = angular.copy(sortedList);
        this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(sortedList);
        if (!this.domain.newRecord) {
            this.saveRelations();
        }
    }

    initDragging ( $gridElement, self ) {
        $gridElement.find( '.myRow' ).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "start":  function ( event, ui ) {
                var $originalRow = $( this ),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $( $clonedRowCells.get( i ) ).width( $( $originalRowCells.get( i ) ).width() );
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );
        $gridElement.find( '.myRow' ).droppable( {
            "drop": function ( event, ui ) {
                let draggingRowKey = ui.draggable.data( "keyValue" );
                let targetRowKey = $( event.target ).data( "keyValue" );
                let draggingIndex = null;
                let targetIndex = null;
                draggingIndex = self.originalRelationData.indexOf( draggingRowKey );
                targetIndex = self.originalRelationData.indexOf( targetRowKey );
                // if (self.draggingAllowed(self, draggingIndex, targetIndex)) {
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.taskSequence;
                targetSequence = targetRowKey.taskSequence;
                var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                var moveTo = angular.copy( self.originalRelationData[targetIndex] );
                self.originalRelationData.forEach(row => {
                    if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                        row.taskSequence += draggingDirection;
                    }
                });
                self.originalRelationData[targetIndex].taskSequence += draggingDirection;
                self.originalRelationData[draggingIndex].taskSequence = moveTo.taskSequence;
                $gridElement.dxDataGrid( "instance" ).refresh();
                $gridElement.dxDataGrid( "instance" ).repaint();
                // }
            }
        } );
    }

    // draggingAllowed(self, draggingIndex, targetIndex) {
    //     let index;
    //     for (index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
    //         if (self.fmeTaskPlanGridData[index].isHeader === "T") {
    //             return false;
    //         }
    //     }
    //     return true;
    // }

    saveRelations () {
        let params = {
            "lowerTemplateList": this.gridListData,
            "isNew":             false,
            "businessUnit":      this.userData.businessUnit,
            "appliesTo":         this.domain.fromModule
        };

        this.fmeTaskPlanTemplateResultService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.gridListData.indexOf(this.domain.currentSelectedRelation);
                this.gridListData = data.lowerTemplateList();
                this.currentRelationGridResults = this.gridListData.slice();
                this.domain.originalRelationData[this.domain.currentSelectedRecord.templateULSN] = angular.copy(this.gridListData);
                if (index >= 0) {
                    this.currentSelectedRelation = this.gridListData[index];
                } else {
                    this.currentSelectedRelation = {};
                }
                this.timeout(() => {
                    this.changeSelectedRow();
                });
            }
        });
    }

    loadTaskPlanText(mtsn, taskCode) {
        if (mtsn == this.loadedMtsn) {
            return;
        }
        this.getMemoText(mtsn).then(text => {
            if (taskCode == this.domain.currentSelectedRelation.taskCode) {
                this.originalTemplateText = text;
                this.templateText = text;
                this.loadedMtsn = mtsn;
            }
        });
    }

    getMemoText(mtsn) {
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
                    "businessUnit": this.domain.currentSelectedRelation.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.fmeTaskPlanTemplateResultService.getMemoText(riMemoTextRequestDTO).then(data => {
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
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentRelationGridResults.length && index != this.domain.currentRelationGridResults.length - 1;
    }

    allowPrev() {
        let index = this.domain.currentRelationGridResults.indexOf(this.domain.currentSelectedRelation);
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentRelationGridResults.length && index;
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
}

export default fmeTaskPlanTemplateResultController;
