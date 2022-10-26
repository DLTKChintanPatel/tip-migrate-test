// LINT_TAG 8A33C98EE5A5865D88C84BE61DBA382408406889FB1D64FD3C97F760CECF6B69
'use strict';
import $log from 'hlog';
import moment from 'moment';
import AdvProductQualityController from '../advProductQuality.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsData, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridGetSelectedRowKeys } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDmTaskCodeFindForm } from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm.controller';
import { openApqStatusPresentationModal } from "./apqStatusPresentationModal/apqStatusPresentationModal.controller";
import { saveAttachmentBars, cancelAttachmentBars } from "../../attachmentBar/attachmentBar";
import lodash from 'lodash';

class ApqTaskPlanController extends AdvProductQualityController {
    constructor(dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, $compile, $filter, messageDialogBoxService, notificationService, apqTaskPlanService) {
        super('apqTaskPlan', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        let self = this;
        this.filter = $filter;
        this.apqTaskPlanService = apqTaskPlanService;
        this.$compile = $compile;

        this.apqTaskPlanGridContainer = this.enums.APQ_TASK_PLAN_GRID_CONTAINER;
        this.apqTaskPlanGridGenericName = this.enums.APQ_TASK_PLAN_GRID_GENERIC_NAME;
        this.apqTaskCodeGridContainer = this.enums.APQ_TASK_CODE_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = this.enums.APQ_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = this.enums.APQ_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.taskPlanTemplateUpper = [];
        this.apqTypeTaskPlanTempRelList = [];
        this.currentSelectedRecordApqType = null;
        this.allAttachmentBarSettings = [];
        this.isHeaderTask = false;
        this.timeout = $timeout;
        this.forceLoadApqTaskRelatedMemo = false;
        this.activate(false);

        $scope.$on( this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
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
        this.apqRecord = this.domain.getApqRecord();
        this.apqTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.apqRecord.apqStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.restrictedDiffLoginApprovalCompletion = lodash.get(this.domain.apqData, 'apqType.restrictTaskCompletion', "F") == "T";

        if (this.domain.apqData.apqType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.apqRecord.apqWhoResp)) {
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

        this.selectedApqTaskPlanRowIndex = -1;
        this.indexNeedsToBeSelectedAfterUpdate = -1;
        this.isTaskPlanGridCellUpdating = false;
        this.apqTaskPlanGridConfig = this.getApqTaskPlanGridConfig( this );

        this.getApqTaskCodeList();
        this.initAttachmentBars();
        if (loadGridData) {
            this.loadApqTaskPlanGrid();
        } else {
            this.apqTaskPlanGridData = this.domain.apqTaskPlanGridData;
            this.apqTaskPlanGridData = this.filter('orderBy')(this.domain.apqTaskPlanGridData, 'taskSequence');
            this.prepareApqTaskPlanGridData();
        }

        if (this.apqRecord && this.apqRecord.apqsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.apqRecord.apqsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessApqTask').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        //  this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessApqTask').modal('show');
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("APQ" + this.apqRecord.apqsn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }
    }

    getApqTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.apqTaskPlanService.getApqTaskPlanGridColumns( this.vari[0], self, this.scope, self.$compile );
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
                self.selectedApqTaskPlanRowIndex = self.selectedApqTaskPlanRowIndex ? self.selectedApqTaskPlanRowIndex : 0;
                console.log("selecting from contentReady", self.selectedApqTaskPlanRowIndex);
                if (self.selectedApqTaskPlanRowIndex >= 0)
                    e.component.selectRowsByIndexes(self.selectedApqTaskPlanRowIndex);
                else if (self.apqTaskPlanGridData && self.apqTaskPlanGridData.length > 0) {
                    self.selectedApqTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes(0);
                }
                self.updateViews();
            } else if (self.apqTaskPlanGridData) {
                let index = self.apqTaskPlanGridData.findIndex(element => element.taskCode === keys[0].taskCode);
                if (index >= 0) {
                    self.selectedApqTaskPlanRowIndex = index;
                    e.component.selectRowsByIndexes(index);
                    if (self.forceLoadApqTaskRelatedMemo) {
                        self.updateViews();
                        self.forceLoadApqTaskRelatedMemo = false;
                    }
                }
            }
            self.initDragging( e.element, this );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( self.apqTaskPlanGridContainer, e.key );
            console.log("onEditingStart: ", currentRow, self.selectedApqTaskPlanRowIndex);
            if ( self.selectedApqTaskPlanRowIndex !== currentRow ) {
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
                if (e.column.dataField != 'percentComplete' && e.data.isHeader == 'T') {
                    e.cancel = true;
                } else if ((e.column.dataField == 'daysRequired' && e.data.dateActionDue)
                    || (e.column.dataField == 'dateActionDue' && e.data.daysRequired && e.data.daysRequired > 0)
                    || (e.column.dataField == 'dateExtended' && !e.data.dateActionDue)) {
                    console.log("cancel edit ", e.data);
                    e.cancel = true;
                } else if ((e.column.dataField == 'dateCompleted' && !self.isOkToCompleteTask(self.currentSelectedTask))) {
                    e.cancel = true;
                } else if ((e.column.dataField == 'dateCompleted' || e.column.dataField == 'completedBy') &&
                        !self.allowEditDateCompleteAndCompleteBy(self)) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = gridGetRowIndexByKey( self.apqTaskPlanGridContainer, e.selectedRowsData[0] );
                console.log("Selection Changed: ", currentRow, self.selectedApqTaskPlanRowIndex);
                if ( ( self.selectedApqTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    self.selectedApqTaskPlanRowIndex = currentRow;
                    if (self.isModified) {
                        self.isModified = false;
                        gridSaveEditData(self.apqTaskPlanGridContainer).then( () => {
                            self.saveTaskPlans().then( () => {
                                console.log("selecting from selectionChanged", self.selectedApqTaskPlanRowIndex);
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
            gridSaveEditData( self.apqTaskPlanGridContainer );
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
                if (self.domain.apqData.apqType.editTaskPlanDateComplete == 'T') {
                    e.component.columnOption("dateCompleted", "allowEditing", true);
                    e.component.columnOption("completedBy", "allowEditing", true);
                } else {
                    e.component.columnOption("dateCompleted", "allowEditing", false);
                    e.component.columnOption("completedBy", "allowEditing", false);
                }
                if (e.column && (!e.column.type || e.column.type != "selection")) {
                    e.component.selectRowsByIndexes( e.rowIndex );
                }
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            let rowNeedsToBeUpdate = this.apqTaskPlanGridData.find(taskPlan => this.checkIfTaskPlansAreSame(taskPlan, e.data));
            if (rowNeedsToBeUpdate) {
                lodash.merge(rowNeedsToBeUpdate, e.data);
            }
            if (this.indexNeedsToBeSelectedAfterUpdate != -1) {
                console.log("selecting from Row Updated", self.selectedApqTaskPlanRowIndex);
                e.component.selectRowsByIndexes(this.indexNeedsToBeSelectedAfterUpdate);
            }
            this.indexNeedsToBeSelectedAfterUpdate = -1;
            this.isTaskPlanGridCellUpdating = false;
            if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                this.lockApq(this.apqRecord.apqsn);
                this.subscribeApqRecord();
            }
            if (e.key.dateCompleted && self.isNullOrEmptyZeroAsNotNull(e.key.completedBy)) {
                e.key.completedBy = self.userData.loginId;
            }
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            self.isModified = true;
            let d = $.Deferred();
            e.cancel = d.promise();
            self.isTaskPlanGridCellUpdating = true;
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                self.loginInputValidityTest(d, e, "assignTo", self);
            } else if ( e.key.dateCompleted && e.newData.completedBy != undefined
                            && !self.isNullOrEmptyZeroAsNotNull(e.oldData.completedBy)
                                && self.isNullOrEmptyZeroAsNotNull(e.newData.completedBy) ) {
                e.component.cancelEditData();
                self.showMessageBox('PLEASE_ENTER_COMPLETE_BY', this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then((res) => {
                        self.focusOnACell("completedBy", self);
                    });
                self.isTaskPlanGridCellUpdating = false;
                d.reject();
            } else if (e.newData.completedBy && (e.oldData.completedBy != e.newData.completedBy)) {
                self.loginInputValidityTest(d, e, "completedBy", self);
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

        gridConfig.stateStoring = initGridStateStoring(self, self.apqTaskPlanGridContainer, self.apqTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqTaskPlanGridContainer, self.apqTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        setTimeout(() => {
            this.isScreenViewOnly = true;
            this.gridCanEdit = false;
            this.taskDescriptionAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
        });
    }

    loginInputValidityTest(deferred, gridEvent, field, self) {
        let params = {
            "loginId":      gridEvent.newData[field],
            "businessUnit": self.userData.businessUnit
        };
        self.apqTaskPlanService.validateAssignToData( params ).then( data =>{
            if ( data.message ) {
                if ( data.message.includes( "INVALID" ) ) {
                    gridEvent.component.cancelEditData();
                    self.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', this.enums.MESSAGE_DIALOG_BOX.OK).then (() =>{
                        self.focusOnACell(field, self);
                    });
                }
                self.isTaskPlanGridCellUpdating = false;
                deferred.reject();
            } else {
                gridEvent.key[field] = gridEvent.newData[field];
                self.isModified = true;
                deferred.resolve();
            }
        } );
    }

    focusOnACell(cellName, self) {
        let index = gridGetRowIndexByKey(self.apqTaskPlanGridContainer, self.currentSelectedTask);
        self.setFocusOnAParticularCellOfGrid(index, self.apqTaskPlanGridContainer, cellName, self.timeout);
    }

    allowEditDateCompleteAndCompleteBy(self) {
        return self.loginIdApprGrpValidity(self) && lodash.get(self.currentSelectedTask, "taskComplete", "F") == "F";
    }

    loginIdApprGrpValidity(self) {
        return !self.restrictedDiffLoginApprovalCompletion || self.validLoginIdOrApprovalGroup(self);
    }

    validLoginIdOrApprovalGroup (self) {
        let loginIdOrAppGrp = lodash.get(this.currentSelectedTask, 'assignTo', '');
        if (self.isNullOrEmptyZeroAsNotNull(loginIdOrAppGrp)) {
            return false;
        }
        return self.isSameLoginIdOrValidApprGrpMember(self.userData.loginId, loginIdOrAppGrp, self.enums.MODULE_NAME.APQ);
    }

    // APQ Task Plan Grid Section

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
        let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.apqTaskPlanGridData.indexOf(row);
            this.apqTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        if (this.selectedApqTaskPlanRowIndex >= this.apqTaskPlanGridData.length) {
            this.selectedApqTaskPlanRowIndex = this.apqTaskPlanGridData.length - 1;
        }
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
        let unSortedList = angular.copy(this.apqTaskPlanGridData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.apqTaskPlanGridData = angular.copy(sortedList);
        this.saveTaskPlans();
    }

    isOkToCompleteTask(row) {
        if ( !this.loginIdApprGrpValidity(this) ) {
            this.showMessageBox('CURRENT_TASK_PLAN_ROW_IS_NOT_ALLOWED_ASSIGNEE_IS_NOT_PROPER', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (row && row.isHeader == "T" && !this.isAssociatedTaskPlansOfHeaderCompleted(row)) {
            this.showMessageBox('ONE_OR_MORE_TASKS_ASSOCIATED_TO_THIS_HEADER_TASK_ARE_NOT_COMPLETE', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (row.riskAssessmentReq == "T" && (!row.riskAssessmentLevel || row.riskAssessmentLevel == "" || row.riskAssessmentLevel == undefined)) {
            this.showMessageBox('RSK_ASSESSMENT_EVALUATION_REQUIRED_FOR_TASK', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row && this.isOkToCompleteTask(row)) {
            row.taskReopening = row.taskComplete;
            row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
            this.saveTaskPlans();
        }
    }

    clickApproveDisapprove() {
        let row = this.getSelectedRow();
        if (row) {
            if (this.isNullOrEmpty(row.approvedBy)) {
                row.approvedBy = this.userData.loginId;
                row.dateApproved = this.getCurrentDatetime();
            } else {
                row.approvedBy = "";
                row.dateApproved = null;
            }
            this.saveTaskPlans();
        }
    }

    getCurrentDatetime() {
        let currentDate = new Date();
        return this.dateToFrmtDateDetailed(currentDate);
    }

    populateManualCompletionTaskCompleteFlag() {
        this.apqTaskPlanGridData = this.apqTaskPlanGridData.map( (taskPlan) => {
            if ( taskPlan.dateCompleted && taskPlan.taskComplete != 'T' ) {
                taskPlan.taskReopening = 'F';
                taskPlan.taskCompleting = 'T';
            }
            return taskPlan;
        });
    }

    saveTaskPlans() {
        let deferred = this.$q.defer();

        let errorMsg = "";
        let failedRowData = null;
        this.apqTaskPlanGridData.forEach(row => {
            if (this.domain.apqData.apqType.reqTaskActionDueDate == 'T' &&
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
                let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
                let index = gridGetRowIndexByKey(this.apqTaskPlanGridContainer, failedRowData);
                dataGrid.focus(dataGrid.getCellElement(index, 'dateActionDue'));
                dataGrid.editCell(index, "dateActionDue");
                deferred.resolve(false);
            });
        } else {
            this.populateManualCompletionTaskCompleteFlag();
            saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
                let request = {
                    "apqsn":              this.apqRecord.apqsn,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "recordBusinessUnit": this.apqRecord.businessUnit,
                    "apqTaskPlans":       this.apqTaskPlanGridData,
                };
                this.formatDatesToString(request.apqTaskPlans);
                this.apqTaskPlanService.saveApqTaskPlans(request).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        deferred.resolve(false);
                    } else {
                        this.forceLoadApqTaskRelatedMemo = true;
                        this.isModified = false;
                        this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                        this.prepareApqTaskPlanGridData();
                        this.setCurrentSelectedTask(this.apqTaskPlanGridData);
                        deferred.resolve(true);
                    }
                });
            });
        }
        return deferred.promise;
    }

    setCurrentSelectedTask(newUpdatedTaskList) {
        let row = this.getSelectedRow();
        if (!row || !newUpdatedTaskList) {
            return;
        }
        this.currentSelectedTask = newUpdatedTaskList.find((task) => (row.tpsn == task.tpsn
            && row.apqsn == task.apqsn && row.businessUnit == task.businessUnit));
        return;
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
            if (self.domain.lockedSnInCurrentSession != self.apqRecord.apqsn) {
                self.lockApq(self.apqRecord.apqsn);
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
        if (self.domain.lockedSnInCurrentSession != self.apqRecord.apqsn) {
            self.lockApq(self.apqRecord.apqsn);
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
            "moduleType":          "APQ",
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
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.apqTaskCodeAttachSettings = {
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

        this.apqTaskTemplateAttachSettings = {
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
        this.setupAttachBars(this.apqTaskCodeAttachSettings);
        this.setupAttachBars(this.apqTaskTemplateAttachSettings);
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
    getApqTaskCodeList() {
        let params = {
            "appliesToAPQ": "T",
            "businessUnit": this.userData.businessUnit
        };
        this.apqTaskPlanService.getApqTaskCodeList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqTaskCodeList = data.dmTaskCodeList ? data.dmTaskCodeList : [];
            }
        });
    }

    openApqTaskCodeGrid() {
        this.apqTaskCodeGridData = angular.copy(this.apqTaskCodeList);
        let dataGrid = getGridInstance(this.apqTaskCodeGridContainer);
        if (dataGrid) {
            dataGrid.deselectAll();
        }
        this.apqTaskCodeGridConfig = this.getApqTaskCodeGridConfig();
        angular.element('#ApqTaskCodeModal').modal('show');
        if (this.apqTaskCodeGridData && this.apqTaskCodeGridData.length > 0) {
            dataGrid.selectRows(this.apqTaskCodeGridData[0], false ).then(() => {
                this.timeout(()=> {
                    this.scrollToSelectedListRow(dataGrid, 0);
                }, 300);
            });
        }
    }

    getApqTaskCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getApqTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode": "multiple",
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.apqTaskCodeGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                let apqTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                this.apqTaskCodeAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let apqTaskCodeRowData = e.data;
                this.apqTaskCodeAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadApqTaskCodeMemoText(e);
        };
        return gridConfig;
    }

    getEditorConfigTaskCodeText() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.apqTaskCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then((data) => {
                if (data) {
                    this.navBackToApqProcessing();
                }
            });
        });
    }

    cancelAndNavBack() {
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            this.isModified = false;
            this.navBackToApqProcessing();
        });
    }

    loadApqTaskCodeMemoText(e) {
        var self = this;
        e.currentSelectedRowKeys.forEach(function (rowData) {
            let apqTaskCodeTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (apqTaskCodeTextReqDto.mtsn != null && apqTaskCodeTextReqDto.mtsn != 0) {
                self.apqTaskPlanService.getMemoText(apqTaskCodeTextReqDto).then(data => {
                    self.apqTaskCodeText = data.text;
                });
            } else {
                self.apqTaskCodeText = '';
            }
        });
    }

    insertTaskByApqTaskCode() {
        if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
            this.lockApq(this.apqRecord.apqsn);
        }
        let dataGrid = getGridInstance(this.apqTaskCodeGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#ApqTaskCodeModal').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for (let dataIndex = 0; dataIndex < this.apqTaskPlanGridData.length; dataIndex++) {
                if (this.apqTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                    this.apqTaskPlanGridData[dataIndex].taskSequence += offset;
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
                "apqsn":                 this.apqRecord.apqsn,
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
                "approvalRequired":      selectedRows[i].taskApprovalRequired,
            };
            //coming from single task select using fully spelled out name
            if (selectedRows[i].riskAssesmentRequired && selectedRows[i].riskAssesmentRequired == "T" ) {
                taskObject.riskAssessmentReq = "T";
            }
            nullFields.forEach(field => {
                taskObject[field] = null;
            });
            this.apqTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.apqTaskPlanGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let row = gridGetSelectedRowsData(this.apqTaskPlanGridContainer);
        return row;
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid() {
        if (this.taskPlanTemplateUpper.length == 0) {
            this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
            this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
            let params = {
                "RStatus":      "A",
                "appliesToAPQ": "T",
                "businessUnit": this.userData.businessUnit
            };
            this.apqTaskPlanService.getApqTaskPlanTemplateList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
                    this.getApqTypeTaskPlanTempRelList();
                }
            });
        } else {
            this.getApqTypeTaskPlanTempRelList();
        }
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.apqTaskTemplateText = '';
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
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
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
                let apqTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                if (apqTaskCodeRowData) {
                    this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
                    this.loadApqTaskTemplateMemoTextByRow(apqTaskCodeRowData);
                }
            } else if (keys.length > 0) {
                this.loadApqTaskTemplateMemoText(keys);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let apqTaskCodeRowData = e.data;
                this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let dataRows = lodash.get(e, 'currentSelectedRowKeys', []);
            this.loadApqTaskTemplateMemoText(dataRows);
        };
        return gridConfig;
    }

    loadApqTaskTemplateMemoText(rows) {
        rows.forEach((rowData) => {
            this.loadApqTaskTemplateMemoTextByRow(rowData);
        });
    }

    loadApqTaskTemplateMemoTextByRow(rowData) {
        let apqTaskTemplateTextReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskPlanMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (apqTaskTemplateTextReqDto.mtsn != null && apqTaskTemplateTextReqDto.mtsn != 0) {
            this.apqTaskPlanService.getMemoText(apqTaskTemplateTextReqDto).then(data => {
                this.apqTaskTemplateText = data.text;
            });
        } else {
            this.apqTaskTemplateText = '';
        }
    }

    insertTaskUsingTemplate() {
        angular.element('#ApqTaskPlanTemplateModal').modal('hide');
        if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
            this.lockApq(this.apqRecord.apqsn);
        }
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = this.taskPlanTemplateLower.length;
            for (let dataIndex = 0; dataIndex < this.apqTaskPlanGridData.length; dataIndex++) {
                if (this.apqTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                    this.apqTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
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
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'APQ';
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

    navBackToApqProcessing() {
        this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentApqRecordIndex]).then(() => {
            this.$state.go('app.advproductquality.apqprocessing');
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
                draggingIndex = self.apqTaskPlanGridData.indexOf( draggingRowKey );
                targetIndex = self.apqTaskPlanGridData.indexOf( targetRowKey );
                if (self.draggingAllowed(self, draggingIndex, targetIndex)) {
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.taskSequence;
                    targetSequence = targetRowKey.taskSequence;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.apqTaskPlanGridData[targetIndex] );
                    self.apqTaskPlanGridData.forEach(row => {
                        if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                            row.taskSequence += draggingDirection;
                        }
                    });
                    self.apqTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                    self.apqTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                    let draggingRow = self.apqTaskPlanGridData[draggingIndex];
                    self.apqTaskPlanGridData.splice(draggingIndex, 1);
                    self.apqTaskPlanGridData.splice(targetIndex, 0, draggingRow);
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                }
            }
        } );
    }

    draggingAllowed(self, draggingIndex, targetIndex) {
        let index;
        for (index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
            if (self.apqTaskPlanGridData[index] && self.apqTaskPlanGridData[index].isHeader === "T") {
                return false;
            }
        }
        return true;
    }

    loadApqTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        this.apqRecord.apqsn
        };
        this.apqTaskPlanService.getApqTaskPlanList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                    this.domain.apqTaskPlanGridData = this.apqTaskPlanGridData;
                    this.prepareApqTaskPlanGridData();
                }
            } );
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getApqRecord().apqSupplier, this.domain.getApqRecord().siteCode, true, true, true);
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(rows) {
        this.isModified = true;
        angular.element('#findAssigneeModel').modal('hide');
        let datagrid = getGridInstance(this.apqTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.apqTaskPlanGridData.findIndex(row => row.apqTaskPlanPk === key.apqTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.apqTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.apqTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
                if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                    this.lockApq(this.apqRecord.apqsn);
                }
            }
        }
    }

    openRiskAssessmentModal(rowIndex) {
        let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
        let selectedRow = dataGrid.getKeyByRowIndex(rowIndex);
        this.occurrence = selectedRow.occurrence;
        this.effectiveness = selectedRow.effectiveness;
        this.organization = selectedRow.organization;
        this.riskAssessmentLevel = selectedRow.riskAssessmentLevel;
        this.riskDesc = selectedRow.riskDesc;
        this.riskMitigations = selectedRow.riskMitigations;
        this.riskModalModified = false;
        this.currentSelectedApqTaskPlanRow = selectedRow;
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
        this.isHeaderTask = (row && row.isHeader == 'T');
        this.currentSelectedTask = row;
        if (row) {
            let index = this.apqTaskPlanGridData.findIndex(element => element.taskCode === row.taskCode);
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
            "moduleType":   "APQ",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
            this.apqTaskPlanService.getMemoText( resultTextReqDto )
                .then( data => {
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
        openDmTaskCodeFindForm(this, false, "APQ");
    }

    dmTaskCodeFindFormGridClickOK(data) {
        angular.element("#dmTaskCodeQuery").modal('hide');
        if (data && data.length > 0) {
            this.setTaskCodeData(data[0], this.rowIndexForTaskCodeFindForm);
            if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                this.lockApq(this.apqRecord.apqsn);
            }
        }
    }

    validateAndSetTaskCode(taskCode, rowIndex, cellElement, self) {
        let index = self.apqTaskCodeList.findIndex(row => row.taskCode === taskCode);
        if (index > -1) {
            self.setTaskCodeData(self.apqTaskCodeList[index], rowIndex);
        } else {
            self.messageDialogBoxService.show(self.getVariMessage("INVALID_TASK_CODE"), self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.apqTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskCode");
            });
        }
    }

    setTaskCodeData(taskCodeData, rowIndex) {
        let datagrid = getGridInstance(this.apqTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        let index = this.apqTaskPlanGridData.findIndex(row => row.apqTaskPlanPk === key.apqTaskPlanPk);
        if (index > -1) {
            this.apqTaskPlanGridData[index].taskCode = taskCodeData.taskCode;
            this.apqTaskPlanGridData[index].taskDesc = taskCodeData.taskDesc;
            this.apqTaskPlanGridData[index].isHeader = taskCodeData.header;
            this.apqTaskPlanGridData[index].approvalRequired = taskCodeData.taskApprovalRequired;
            this.isModified = true;
        }
    }

    validateTaskSequence(value, rowIndex, cellElement, self) {
        if (self.isNullOrEmpty(value)) {
            self.showMessageBox("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.apqTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    validateDateActionDue(value, rowIndex, cellElement, self) {
        if (self.domain.getApqType() && self.domain.getApqType().reqTaskActionDueDate && self.isNullOrEmpty(value)) {
            self.showMessageBox("INVALID_ACTION_DUE_DATE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(self.apqTaskPlanGridContainer);
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    openPresentationModal() {
        openApqStatusPresentationModal(this.apqTaskPlanGridData, this.apqRecord);
    }

    prepareApqTaskPlanGridData() {
        this.apqTaskPlanGridData = this.filter('orderBy')(this.apqTaskPlanGridData, 'taskSequence');
        this.apqTaskPlanGridData.forEach(row => {
            row.isTaskPlanTextRevised = "F";
            row.isResultTextRevised = "F";
        });
    }

    isAssociatedTaskPlansOfHeaderCompleted(headerRow) {
        let isCompleted = true;
        let apqTaskList = angular.copy(this.apqTaskPlanGridData);
        apqTaskList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1);
        let index = apqTaskList.findIndex(item => (item.taskCode == headerRow.taskCode) && (item.taskSequence == headerRow.taskSequence));
        for (let i = index + 1; i < apqTaskList.length; i++) {
            if (apqTaskList[i].isHeader == 'T') {
                break;
            }
            if (apqTaskList[i].taskComplete != 'T') {
                isCompleted = false;
                break;
            }
        }
        return isCompleted;
    }

    getApqTypeTaskPlanTempRelList() {
        if (this.currentSelectedRecordApqType != this.domain.getApqType().type) {
            this.currentSelectedRecordApqType = this.domain.getApqType().type;
            let params = {
                "type":         this.currentSelectedRecordApqType,
                "businessUnit": this.userData.businessUnit
            };

            this.apqTaskPlanService.getApqTypeTaskPlanTempRelList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeTaskPlanTempRelList != null) {
                        this.apqTypeTaskPlanTempRelList = data.apqTypeTaskPlanTempRelList;
                    } else {
                        this.apqTypeTaskPlanTempRelList = [];
                    }
                    if (this.apqTypeTaskPlanTempRelList.length > 0) {
                        this.taskPlanTemplateUpper = this.taskPlanTemplateUpper.filter(item => {
                            return this.apqTypeTaskPlanTempRelList.find(element =>  {
                                return element.templateName === item.gtaskPlanTemplateUpper.templateName;
                            });
                        });
                    }
                    this.showApqTaskPlanTemplateModal();
                }
            });
        } else {
            this.showApqTaskPlanTemplateModal();
        }
    }

    showApqTaskPlanTemplateModal() {
        angular.element('#ApqTaskPlanTemplateModal').modal('show');
        this.timeout(() => {
            let dataGrid = getGridInstance(this.taskPlanTemplateUpperGridContainer);
            dataGrid.selectRowsByIndexes(0);
            this.apqTaskTemplateText = '';
            let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
            // forcefully refreshing the grid so that onContentReady() gets initiated.
            let lowerDataGrid = getGridInstance(this.taskPlanTemplateLowerGridContainer);
            if (lowerDataGrid) {
                lowerDataGrid.refresh();
            }
            dataGrid.refresh();
        }, 100);
    }

    completeDisabled() {
        if (this.isScreenViewOnly || this.isHeaderTask) {
            return true;
        }
        let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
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

    approveDisapproveDisabled() {
        let btnDisabled = false;
        if (this.isScreenViewOnly || "T" != this.domain.apqPwadmin.allowPerformTaskApproval) {
            btnDisabled = true;
        } else {
            let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
            if (dataGrid) {
                let rows = dataGrid.getSelectedRowsData();
                if (rows.length != 1 || "T" != rows[0].approvalRequired || this.isNullOrEmpty(rows[0].dateCompleted)) {
                    btnDisabled = true;
                }
            } else {
                btnDisabled = true;
            }
        }
        return btnDisabled;
    }

    getTaskPlanDateFields() {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended', 'scheduledStartDate' ];
    }

    formatDatesToString(taskPlanList) {
        if (taskPlanList) {
            let allDateFields = this.getTaskPlanDateFields();
            taskPlanList.forEach(taskPlan => {
                allDateFields.forEach(dateField => {
                    taskPlan[dateField] = taskPlan[dateField] ? moment(taskPlan[dateField]).format('MM/DD/YYYY hh:mm:ss') : null;
                });
            });
        }
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.apqTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.assignTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drillDownInfo(index, field) {
        let datagrid = getGridInstance(this.apqTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                this.timeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data[field], this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }
}

export default ApqTaskPlanController;
