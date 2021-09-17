// LINT_TAG E42766F35159D873858978F88A8066A118A5764C720AD50984319C77E90044D0
'use strict';
import $log from 'hlog';
import ChangeManagementController from '../changeManagement.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsData, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridGetSelectedRowKeys } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDmTaskCodeFindForm } from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm.controller';
// import { openCmStatusPresentationModal } from "./cmStatusPresentationModal/cmStatusPresentationModal.controller";
import { saveAttachmentBars, cancelAttachmentBars } from "../../attachmentBar/attachmentBar";
import lodash from 'lodash';

class CmTaskPlanController extends ChangeManagementController {
    constructor(dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, $compile, $filter, messageDialogBoxService, notificationService, cmTaskPlanService) {
        super('cmTaskPlan', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        let self = this;
        this.filter = $filter;
        this.cmTaskPlanService = cmTaskPlanService;
        this.$compile = $compile;

        this.cmTaskPlanGridContainer = this.enums.CM_TASK_PLAN_GRID_CONTAINER;
        this.cmTaskPlanGridGenericName = this.enums.CM_TASK_PLAN_GRID_GENERIC_NAME;
        this.cmTaskCodeGridContainer = this.enums.CM_TASK_CODE_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = this.enums.CM_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = this.enums.CM_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.taskPlanTemplateUpper = [];
        this.cmTypeTaskPlanTempRelList = [];
        this.currentSelectedRecordCmType = null;
        this.allAttachmentBarSettings = [];
        this.activate(false);

        $scope.$on( this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            if (self.isModified) {
                self.saveTaskPlans().then( () => {
                    self.isModified = false;
                    self.activate(true);
                });
            } else {
                self.activate(true);
            }
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.isModified) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate(loadGridData) {
        this.cmRecord = this.domain.getCmRecord();
        this.cmTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.cmRecord.cmStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.cmRecord.cmsn) {
            this.lockCm(this.cmRecord.cmsn);
            this.subscribeCmRecord();
        }

        if (this.domain.cmData.cmType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.cmRecord.cmWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText
        };

        this.taskResultsComment = {
            "id":            "taFollow",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskResultsText",
            "ngChangeEvent": this.updateTaskResultsText
        };

        this.selectedCmTaskPlanRowIndex = -1;
        this.indexNeedsToBeSelectedAfterUpdate = -1;
        this.isTaskPlanGridCellUpdating = false;
        this.cmTaskPlanGridConfig = this.getCmTaskPlanGridConfig( this );

        this.getCmTaskCodeList();
        this.initAttachmentBars();
        if (loadGridData) {
            this.loadCmTaskPlanGrid();
        } else {
            this.cmTaskPlanGridData = this.domain.cmTaskPlanGridData;
            this.cmTaskPlanGridData = this.filter('orderBy')(this.domain.cmTaskPlanGridData, 'taskSequence');
            this.prepareCmTaskPlanGridData();
        }
    }

    getCmTaskPlanGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.cmTaskPlanService.getCmTaskPlanGridColumns( this.vari[0], self, this.scope, self.$compile );
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0) {
                self.selectedCmTaskPlanRowIndex = self.selectedCmTaskPlanRowIndex ? self.selectedCmTaskPlanRowIndex : 0;
                console.log("selecting from contentReady", self.selectedCmTaskPlanRowIndex);
                if (self.selectedCmTaskPlanRowIndex >= 0)
                    e.component.selectRowsByIndexes(self.selectedCmTaskPlanRowIndex);
                else if (self.cmTaskPlanGridData && self.cmTaskPlanGridData.length > 0) {
                    self.selectedCmTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes(0);
                }
            } else if (self.cmTaskPlanGridData) {
                let index = self.cmTaskPlanGridData.findIndex(element => element.taskCode === keys[0].taskCode);
                if (index >= 0) {
                    self.selectedCmTaskPlanRowIndex = index;
                    e.component.selectRowsByIndexes(index);
                }
            }
            self.updateViews();
            self.initDragging( e.element, this );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( self.cmTaskPlanGridContainer, e.key );
            console.log("onEditingStart: ", currentRow, self.selectedCmTaskPlanRowIndex);
            if ( self.selectedCmTaskPlanRowIndex !== currentRow ) {
                if (self.isModified && self.isTaskPlanGridCellUpdating) {
                    // if a record modified and we select an editing cell then selection event was triggering before update completed
                    // as a result, grid is not being saved properly and populating with the previous data
                    // so we will select the row after update is successful
                    self.indexNeedsToBeSelectedAfterUpdate = currentRow;
                } else {
                    console.log("selecting from Editing Start", currentRow);
                    e.component.selectRowsByIndexes(currentRow, false);
                }
            }

            if ( e.data ) {
                if ((e.column.dataField == 'daysRequired' && e.data.dateActionDue)
                    || (e.column.dataField == 'dateActionDue' && e.data.daysRequired && e.data.daysRequired > 0)
                    || (e.column.dataField == 'dateExtended' && !e.data.dateActionDue)) {
                    console.log("cancel edit ", e.data);
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = gridGetRowIndexByKey( self.cmTaskPlanGridContainer, e.selectedRowsData[0] );
                console.log("Selection Changed: ", currentRow, self.selectedCmTaskPlanRowIndex);
                if ( ( self.selectedCmTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    self.selectedCmTaskPlanRowIndex = currentRow;
                    if (self.isModified) {
                        self.isModified = false;
                        gridSaveEditData(self.cmTaskPlanGridContainer).then( () => {
                            self.saveTaskPlans().then( () => {
                                console.log("selecting from selectionChanged", self.selectedCmTaskPlanRowIndex);
                                e.component.selectRowsByIndexes(currentRow);
                                self.updateViews();
                            });
                        } );
                    } else {
                        self.updateViews();
                    }
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( self.cmTaskPlanGridContainer );
            self.isModified = true;
            self.saveTaskPlans( true );
        };

        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                $log.info( 'onCellClick', e );
                if (self.domain.cmData.cmType.editTaskPlanDateComplete == 'T') {
                    e.component.columnOption("dateCompleted", "allowEditing", true);
                } else {
                    e.component.columnOption("dateCompleted", "allowEditing", false);
                }
                if (e.column && (!e.column.type || e.column.type != "selection")) {
                    e.component.selectRowsByIndexes( e.rowIndex );
                }
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            let rowNeedsToBeUpdate = this.cmTaskPlanGridData.find(taskPlan => this.checkIfTaskPlansAreSame(taskPlan, e.data));
            if (rowNeedsToBeUpdate) {
                lodash.merge(rowNeedsToBeUpdate, e.data);
            }
            if (this.indexNeedsToBeSelectedAfterUpdate != -1) {
                console.log("selecting from Row Updated", self.selectedCmTaskPlanRowIndex);
                e.component.selectRowsByIndexes(this.indexNeedsToBeSelectedAfterUpdate);
            }
            this.indexNeedsToBeSelectedAfterUpdate = -1;
            this.isTaskPlanGridCellUpdating = false;
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            self.isModified = true;
            let d = $.Deferred();
            e.cancel = d.promise();
            self.isTaskPlanGridCellUpdating = true;
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": self.userData.businessUnit
                };
                self.cmTaskPlanService.validateAssignToData( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            let warnMessage = data.message.includes("INVALID_MIXED") ? data.message : "ENTER_VALID_LOGINID_OR_APPROVAL_GROUP";
                            self.showMessageBox(warnMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                                let index = gridGetRowIndexByKey(self.cmTaskPlanGridContainer, e.key);
                                e.component.focus(e.component.getCellElement(index, 'assignTo'));
                                e.component.editCell(index, "assignTo");
                            });
                        }
                        self.isTaskPlanGridCellUpdating = false;
                        d.reject();
                    } else {
                        e.key.assignTo = e.newData.assignTo;
                        self.isModified = true;
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };

        // Drop Down
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'scheduleStatus') {
                    col.lookup = {
                        "dataSource": [ {
                            "key":   'Pending',
                            "value": 'Pending'
                        },
                        {
                            "key":   'Late',
                            "value": 'Late'
                        },
                        {
                            "key":   '',
                            "value": ''
                        }
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.cmTaskPlanGridContainer, self.cmTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmTaskPlanGridContainer, self.cmTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    // CM Task Plan Grid Section

    checkIfTaskPlansAreSame(taskPlanA, taskPlanB) {
        return taskPlanA.taskCode == taskPlanB.taskCode && taskPlanA.taskSequence == taskPlanB.taskSequence;
    }

    clickDelete() {
        this.showMessageBox('DELETING_TASK_PLAN_WILL_ALSO_DELETE_ASSOCIATED_RISK_ASSESSMENT_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTasks();
            }
        });
    }

    deleteTasks() {
        let dataGrid = getGridInstance(this.cmTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.cmTaskPlanGridData.indexOf(row);
            this.cmTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.saveTaskPlans();
    }

    clickResequence() {
        this.showMessageBox('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
            if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.resequence();
            }
        });
    }

    resequence() {
        let unSortedList = angular.copy(this.cmTaskPlanGridData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.cmTaskPlanGridData = angular.copy(sortedList);
        this.saveTaskPlans();
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row) {
            if (row && row.isHeader == "T" && !this.isAssociatedTaskPlansOfHeaderCompleted(row)) {
                this.showMessageBox('ONE_OR_MORE_TASKS_ASSOCIATED_TO_THIS_HEADER_TASK_ARE_NOT_COMPLETE', this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (row.riskAssessmentReq == "T" && (!row.riskAssessmentLevel || row.riskAssessmentLevel == "" || row.riskAssessmentLevel == undefined)) {
                this.showMessageBox('RSK_ASSESSMENT_EVALUATION_REQUIRED_FOR_TASK', this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                row.taskReopening = row.taskComplete;
                row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                this.saveTaskPlans();
            }
        }
    }

    saveTaskPlans() {
        let deferred = this.$q.defer();

        let errorMsg = "";
        let failedRowData = null;
        this.cmTaskPlanGridData.forEach(row => {
            if (this.domain.cmData.cmType.reqTaskActionDueDate == 'T' &&
                !this.isNullOrEmpty(row.assignTo) &&
                this.isNullOrEmpty(row.dateActionDue) &&
                this.isNullOrEmpty(row.daysRequired)) {
                errorMsg += ", " + row.taskCode;
                if (!failedRowData) {
                    failedRowData = row;
                }
            }
        });
        if (errorMsg.length > 0) {
            errorMsg = errorMsg.slice(2);
            let warningMsg = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE").replace("%1%", errorMsg);
            this.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.isModified = false;
                let dataGrid = getGridInstance(this.cmTaskPlanGridContainer);
                let index = gridGetRowIndexByKey(this.cmTaskPlanGridContainer, failedRowData);
                dataGrid.focus(dataGrid.getCellElement(index, 'dateActionDue'));
                dataGrid.editCell(index, "dateActionDue");
                deferred.resolve(false);
            });
        } else {
            saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
                let request = {
                    "cmsn":               this.cmRecord.cmsn,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "recordBusinessUnit": this.cmRecord.businessUnit,
                    "cmTaskPlans":        this.cmTaskPlanGridData,
                };

                this.cmTaskPlanService.saveCmTaskPlans(request).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        deferred.resolve(false);
                    } else {
                        this.isModified = false;
                        this.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
                        this.prepareCmTaskPlanGridData();
                        deferred.resolve(true);
                    }
                });
            });
        }
        return deferred.promise;
    }

    // Task Description Memo Section
    getEditorConfigTaskDescription() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskDescriptionText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskDescText',
            "readOnly": 'vm.isScreenViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTaskDescriptionText(self) {
        if (!self) {
            self = this;
        }
        let row = self.getSelectedRow();
        if (row != null) {
            self.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = self.taskDescText;
            if (this.bindValue && this.bindValue == "taskDescText") {
                row.taskPlanText = angular.copy(this.textValue);
            }
        }
    }

    // Task Results Memo Section
    getEditorConfigForTaskResults() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskResultsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskResultsText',
            "readOnly": 'vm.isScreenViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTaskResultsText(self) {
        if (!self) {
            self = this;
        }
        let row = self.getSelectedRow();
        if (row != null) {
            self.isModified = true;
            row.isResultTextRevised = 'T';
            row.taskResultText = self.taskResultsText;
            if (this.bindValue && this.bindValue == "taskResultsText") {
                row.taskResultText = angular.copy(this.textValue);
            }
        }
    }

    // Attachment Bars Section
    initAttachmentBars() {
        this.taskDescriptionAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "CM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.taskResultsAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "CM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.cmTaskCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.cmTaskTemplateAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.taskDescriptionAttachSettings);
        this.setupAttachBars(this.taskResultsAttachSettings);
        this.setupAttachBars(this.cmTaskCodeAttachSettings);
        this.setupAttachBars(this.cmTaskTemplateAttachSettings);
        this.allAttachmentBarSettings = [
            this.taskDescriptionAttachSettings,
            this.taskResultsAttachSettings
        ];
    }

    saveTaskDescriptionAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveTaskResultsAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpResult = attachmentGrp;
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    // Task Code Grid Section
    getCmTaskCodeList() {
        let params = {
            "appliesToCM":  "T",
            "businessUnit": this.userData.businessUnit
        };
        this.cmTaskPlanService.getCmTaskCodeList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmTaskCodeList = data.dmTaskCodeList ? data.dmTaskCodeList : [];
            }
        });
    }

    openCmTaskCodeGrid() {
        this.cmTaskCodeGridData = angular.copy(this.cmTaskCodeList);
        this.cmTaskCodeGridConfig = this.getCmTaskCodeGridConfig();
        angular.element('#CmTaskCodeModal').modal('show');
    }

    getCmTaskCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmTaskPlanService.getCmTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode":     "multiple",
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.cmTaskCodeGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                let cmTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                this.cmTaskCodeAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let cmTaskCodeRowData = e.data;
                this.cmTaskCodeAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadCmTaskCodeMemoText(e);
        };
        return gridConfig;
    }

    getEditorConfigTaskCodeText() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.cmTaskCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.cmTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then((data) => {
                if (data) {
                    this.navBackToCmProcessing();
                }
            });
        });
    }

    cancelAndNavBack() {
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            this.isModified = false;
            this.navBackToCmProcessing();
        });
    }

    loadCmTaskCodeMemoText(e) {
        var self = this;
        e.currentSelectedRowKeys.forEach(function (rowData) {
            let cmTaskCodeTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (cmTaskCodeTextReqDto.mtsn != null && cmTaskCodeTextReqDto.mtsn != 0) {
                self.cmTaskPlanService.getMemoText(cmTaskCodeTextReqDto).then(data => {
                    self.cmTaskCodeText = data.text;
                });
            } else {
                self.cmTaskCodeText = '';
            }
        });
    }

    insertTaskByCmTaskCode() {
        let dataGrid = getGridInstance(this.cmTaskCodeGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#CmTaskCodeModal').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for (let dataIndex = 0; dataIndex < this.cmTaskPlanGridData.length; dataIndex++) {
                if (this.cmTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                    this.cmTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        let selectedRowsCopy = angular.copy(selectedRows);
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows, lastSequence) {
        if (!selectedRows) {
            return;
        }

        let nullFields = [
            "parentTpsn", "dateCompleted", "completedBy", "dateInspected", "inspectedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid", "scheduledStartDate", "riskAssessmentLevel",
            "organization"
        ];

        for (let i = 0; i < selectedRows.length; i++) {
            let taskObject = {
                "cmsn":                  this.cmRecord.cmsn,
                "businessUnit":          this.userData.businessUnit,
                "taskCode":              selectedRows[i].taskCode,
                "taskDesc":              selectedRows[i].taskDesc,
                "whoModified":           this.userData.loginId,
                "isHeader":              selectedRows[i].header,
                "taskSequence":          ++lastSequence,
                "taskPlanMtsn":          selectedRows[i].taskPlanMtsn,
                "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                "isTaskPlanTextRevised": this.isNullOrEmpty(selectedRows[i].taskPlanMtsn) ? "F" : "T",
                "taskPlanText":          null,
                "resultMtsn":            0,
                "attachGrpResult":       0,
                "isResultTextRevised":   "F",
                "inspectComplete":       "F",
                "taskComplete":          "F",
                "existInDb":             "F",
                "occurrence":            0,
                "daysRequired":          0,
                "predecessorId":         0,
                "percentComplete":       0,
                "effectiveness":         0,
                "tpsn":                  0,
                "revision":              0,
                "taskId":                1,
                "escsn":                 1,
                "scheduleStatus":        "",
                "riskAssessmentReq":     this.isNullOrEmpty(selectedRows[i].riskAssessmentReq ) || selectedRows[i].riskAssessmentReq != "T" ? "F" : "T",
            };
            //coming from single task select using fully spelled out name
            if (selectedRows[i].riskAssesmentRequired && selectedRows[i].riskAssesmentRequired == "T" ) {
                taskObject.riskAssessmentReq = "T";
            }
            nullFields.forEach(field => {
                taskObject[field] = null;
            });
            this.cmTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.cmTaskPlanGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let row = gridGetSelectedRowsData(this.cmTaskPlanGridContainer);
        return row;
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid() {
        if (this.taskPlanTemplateUpper.length == 0) {
            this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
            this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
            let params = {
                "RStatus":      "A",
                "appliesToCM":  "T",
                "businessUnit": this.userData.businessUnit
            };
            this.cmTaskPlanService.getCmTaskPlanTemplateList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
                    // this.getCmTypeTaskPlanTempRelList();
                    this.showCmTaskPlanTemplateModal();
                }
            });
        } else {
            // this.getCmTypeTaskPlanTempRelList();
            this.showCmTaskPlanTemplateModal();
        }
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.cmTaskTemplateText = '';
                let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
                this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
            }
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.taskPlanTemplateLowerGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            let found = this.taskPlanTemplateLower.find(element => element.taskCode === keys.taskCode);
            if (keys.length == 0 || !found) {
                e.component.selectRowsByIndexes(0);
                let cmTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                if (cmTaskCodeRowData) {
                    this.cmTaskTemplateAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let cmTaskCodeRowData = e.data;
                this.cmTaskTemplateAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadCmTaskTemplateMemoText(e);
        };
        return gridConfig;
    }

    loadCmTaskTemplateMemoText(e) {
        var self = this;
        e.currentSelectedRowKeys.forEach(function (rowData) {
            let cmTaskTemplateTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if (cmTaskTemplateTextReqDto.mtsn != null && cmTaskTemplateTextReqDto.mtsn != 0) {
                self.cmTaskPlanService.getMemoText(cmTaskTemplateTextReqDto).then(data => {
                    self.cmTaskTemplateText = data.text;
                });
            } else {
                self.cmTaskTemplateText = '';
            }
        });
    }

    insertTaskUsingTemplate() {
        angular.element('#CmTaskPlanTemplateModal').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let selectedRowsCopy = angular.copy(this.taskPlanTemplateLower);
        selectedRowsCopy.sort((a, b)=>{
            return a.taskSequence - b.taskSequence;
        });
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    cloneAttachments( selectedRows, lastSequence ) {
        var promiseList = [];
        let self = this;
        selectedRows.forEach( function ( rowData ) {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'CM';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.dataService.copyAttachments( copyAttachmentsDTO )
                    .then( result => {
                        rowData.attachGrpTaskPlan = result.data;
                    } );
                promiseList.push(promise);
            }
        } );
        //Memo texts are being handled on the server
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

    navBackToCmProcessing() {
        this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentCmRecordIndex]).then(() => {
            this.$state.go('app.changemanagement.cmprocessing');
        });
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
                draggingIndex = self.cmTaskPlanGridData.indexOf( draggingRowKey );
                targetIndex = self.cmTaskPlanGridData.indexOf( targetRowKey );
                if (self.draggingAllowed(self, draggingIndex, targetIndex)) {
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.taskSequence;
                    targetSequence = targetRowKey.taskSequence;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.cmTaskPlanGridData[targetIndex] );
                    self.cmTaskPlanGridData.forEach(row => {
                        if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                            row.taskSequence += draggingDirection;
                        }
                    });
                    self.cmTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                    self.cmTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                }
            }
        } );
    }

    draggingAllowed(self, draggingIndex, targetIndex) {
        let index;
        for (index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
            if (self.cmTaskPlanGridData[index] && self.cmTaskPlanGridData[index].isHeader === "T") {
                return false;
            }
        }
        return true;
    }

    loadCmTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "cmsn":         this.cmRecord.cmsn
        };
        this.cmTaskPlanService.getCmTaskPlanList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
                    this.domain.cmTaskPlanGridData = this.cmTaskPlanGridData;
                    this.prepareCmTaskPlanGridData();
                }
            } );
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(rows) {
        this.isModified = true;
        angular.element('#findAssigneeModel').modal('hide');
        let datagrid = getGridInstance(this.cmTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.cmTaskPlanGridData.findIndex(row => row.cmTaskPlanPk === key.cmTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.cmTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.cmTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
            }
        }
    }

    openRiskAssessmentModal(rowIndex) {
        let dataGrid = getGridInstance(this.cmTaskPlanGridContainer);
        let selectedRow = dataGrid.getKeyByRowIndex(rowIndex);
        this.occurrence = selectedRow.occurrence;
        this.effectiveness = selectedRow.effectiveness;
        this.organization = selectedRow.organization;
        this.riskAssessmentLevel = selectedRow.riskAssessmentLevel;
        this.riskDesc = selectedRow.riskDesc;
        this.riskMitigations = selectedRow.riskMitigations;
        this.riskModalModified = false;
        this.currentSelectedCmTaskPlanRow = selectedRow;
        dataGrid.selectRowsByIndexes(rowIndex);
        angular.element('#riskAssessmentModal').modal('show');
    }

    calculateRiskNumber() {
        return (!this.occurrence || !this.organization || !this.effectiveness) ? 0 : this.occurrence * this.organization * this.effectiveness;
    }

    riskAssessmentModalClickOk() {
        let row = this.getSelectedRow();
        if (this.riskModalModified && row) {
            row.occurrence = this.occurrence;
            row.effectiveness = this.effectiveness;
            row.organization = this.organization;
            row.riskAssessmentLevel = this.riskAssessmentLevel;
            row.effectiveness = this.effectiveness;
            row.riskDesc = this.riskDesc;
            row.riskMitigations = this.riskMitigations;
            this.isModified = true;
        }
        angular.element('#riskAssessmentModal').modal('hide');
    }

    setRiskModalModified() {
        this.riskModalModified = true;
    }

    updateViews() {
        let row = this.getSelectedRow();
        if (row) {
            let index = this.cmTaskPlanGridData.findIndex(element => element.taskCode === row.taskCode);
            if (index >= 0) {
                this.updateMemoText(row);
                this.taskDescriptionAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
                this.taskResultsAttachSettings.attachmentGrp = row.attachGrpResult;
                return;
            }
        }
        this.taskDescText = '';
        this.taskResultsText = '';
        this.taskDescriptionAttachSettings.attachmentGrp = 0;
        this.taskResultsAttachSettings.attachmentGrp = 0;
    }

    updateMemoText (row) {
        this.taskDescText = '';
        this.taskResultsText = '';
        this.getMemoText(row.taskPlanMtsn, false);
        this.getMemoText(row.resultMtsn, true);
        row.isTaskPlanTextRevised = 'F';
        row.isResultTextRevised = 'F';
    }

    getMemoText(mtsn, isResult) {
        let resultTextReqDto = {
            "moduleType":   "CM",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
            this.cmTaskPlanService.getMemoText(resultTextReqDto).then(data => {
                if (isResult) {
                    this.taskResultsText = data.text;
                } else {
                    this.taskDescText = data.text;
                }
            });
        }
    }

    openDmTaskCodeFindForm(rowIndex) {
        this.rowIndexForTaskCodeFindForm = rowIndex;
        angular.element("#dmTaskCodeQuery").modal('show');
        openDmTaskCodeFindForm(this, false, "CM");
    }

    dmTaskCodeFindFormGridClickOK(data) {
        angular.element("#dmTaskCodeQuery").modal('hide');
        if (data && data.length > 0) {
            this.setTaskCodeData(data[0], this.rowIndexForTaskCodeFindForm);
        }
    }

    validateAndSetTaskCode(taskCode, rowIndex, cellElement, self) {
        let index = self.cmTaskCodeList.findIndex(row => row.taskCode === taskCode);
        if (index > -1) {
            self.setTaskCodeData(self.cmTaskCodeList[index], rowIndex);
        } else {
            self.messageDialogBoxService.show(self.getVariMessage("INVALID_TASK_CODE"), self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.cmTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskCode");
            });
        }
    }

    setTaskCodeData(taskCodeData, rowIndex) {
        let datagrid = getGridInstance(this.cmTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        let index = this.cmTaskPlanGridData.findIndex(row => row.cmTaskPlanPk === key.cmTaskPlanPk);
        if (index > -1) {
            this.cmTaskPlanGridData[index].taskCode = taskCodeData.taskCode;
            this.cmTaskPlanGridData[index].taskDesc = taskCodeData.taskDesc;
            this.cmTaskPlanGridData[index].isHeader = taskCodeData.header;
            this.isModified = true;
        }
    }

    validateTaskSequence(value, rowIndex, cellElement, self) {
        if (self.isNullOrEmpty(value)) {
            self.showMessageBox("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.cmTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    validateDateActionDue(value, rowIndex, cellElement, self) {
        if (self.domain.getCmType() && self.domain.getCmType().reqTaskActionDueDate && self.isNullOrEmpty(value)) {
            self.showMessageBox("INVALID_ACTION_DUE_DATE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.cmTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    openPresentationModal() {
        openCmStatusPresentationModal(this.cmTaskPlanGridData, this.cmRecord);
    }

    prepareCmTaskPlanGridData() {
        this.cmTaskPlanGridData = this.filter('orderBy')(this.cmTaskPlanGridData, 'taskSequence');
        this.cmTaskPlanGridData.forEach(row => {
            row.isTaskPlanTextRevised = "F";
            row.isResultTextRevised = "F";
        });
    }

    isAssociatedTaskPlansOfHeaderCompleted(headerRow) {
        let isCompleted = true;
        let cmTaskList = angular.copy(this.cmTaskPlanGridData);
        cmTaskList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1);
        let index = cmTaskList.findIndex(item => (item.taskCode == headerRow.taskCode) && (item.taskSequence == headerRow.taskSequence));
        for (let i = index + 1; i < cmTaskList.length; i++) {
            if (cmTaskList[i].isHeader == 'T') {
                break;
            }
            if (cmTaskList[i].taskComplete != 'T') {
                isCompleted = false;
                break;
            }
        }
        return isCompleted;
    }

    // TODO: not sure whether we need it for CM module or not
    getCmTypeTaskPlanTempRelList() {
        if (this.currentSelectedRecordCmType != this.domain.getCmType().type) {
            this.currentSelectedRecordCmType = this.domain.getCmType().type;
            let params = {
                "type":         this.currentSelectedRecordCmType,
                "businessUnit": this.userData.businessUnit
            };

            this.cmTaskPlanService.getCmTypeTaskPlanTempRelList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeTaskPlanTempRelList != null) {
                        this.cmTypeTaskPlanTempRelList = data.cmTypeTaskPlanTempRelList;
                    } else {
                        this.cmTypeTaskPlanTempRelList = [];
                    }
                    if (this.cmTypeTaskPlanTempRelList.length > 0) {
                        this.taskPlanTemplateUpper = this.taskPlanTemplateUpper.filter(item => {
                            return this.cmTypeTaskPlanTempRelList.find(element =>  {
                                return element.templateName === item.gtaskPlanTemplateUpper.templateName;
                            });
                        });
                    }
                    // this.showCmTaskPlanTemplateModal();
                }
            });
        } else {
            // this.showCmTaskPlanTemplateModal();
        }
    }

    showCmTaskPlanTemplateModal() {
        angular.element('#CmTaskPlanTemplateModal').modal('show');
        this.timeout(() => {
            let dataGrid = getGridInstance(this.taskPlanTemplateUpperGridContainer);
            dataGrid.selectRowsByIndexes(0);
            this.cmTaskTemplateText = '';
            let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
        }, 100);
    }

    completeDisabled() {
        if (this.isScreenViewOnly || this.isTaskPlanRestrictToClose) {
            return true;
        }
        let dataGrid = getGridInstance(this.cmTaskPlanGridContainer);
        if (dataGrid) {
            let rows = dataGrid.getSelectedRowsData();
            if (rows.length != 1) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }
}

export default CmTaskPlanController;
