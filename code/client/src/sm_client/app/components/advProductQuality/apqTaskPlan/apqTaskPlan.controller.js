// LINT_TAG 6D2EFAAF7602AAC3DFD37F0A9A7173AB3190C15EAC2780E136F33E40A8DF9F25
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsData, gridSelectRows, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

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
        this.taskPlanTemplateLowerGridContainer = this.enums.APQ_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER; //TODO use edit permission and check status

        this.activate();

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

    activate() {
        this.apqRecord = this.domain.getApqRecord();
        this.apqTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.apqRecord.apqStatus === "WP";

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

        this.currentSelectedApqTaskPlanRow = null;
        this.selectedApqTaskPlanRowIndex = -1;
        this.apqTaskPlanGridConfig = this.getApqTaskPlanGridConfig( this );

        this.getApqTaskCodeList();
        this.initAttachmentBars();
        this.loadApqTaskPlanGrid();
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
        // if(this.caPwadmin.allowTaskPlanSequence === "T"){
        //     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
        // }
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
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes(0);
                self.currentSelectedApqTaskPlanRow = e.component.getSelectedRowsData(0)[0];
                self.selectedApqTaskPlanRowIndex = 0;
            }
            self.initDragging( e.element, this );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'assignTo' ) {
                e.editorOptions.maxLength = 8;
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( self.apqTaskPlanGridContainer, e.key );
            if ( self.selectedApqTaskPlanRowIndex !== currentRow ) {
                e.component.selectRowsByIndexes(currentRow);
                self.currentSelectedApqTaskPlanRow = e.data;
                self.selectedApqTaskPlanRowIndex = currentRow;
            }

            if ( e.data ) {
                if (e.data.isHeader === "T" || (e.column.dataField == 'daysRequired' && e.data.dateActionDue)
                    || (e.column.dataField == 'dateActionDue' && e.data.daysRequired && e.data.daysRequired > 0)
                    || (e.column.dataField == 'dateExtended' && !e.data.dateActionDue)) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = gridGetRowIndexByKey( self.apqTaskPlanGridContainer, e.selectedRowsData[0] );
                if ( ( self.selectedRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    gridSaveEditData(self.apqTaskPlanGridContainer).then( () => {
                        if (self.isModified) {
                            // self.saveTaskPlans().then( () => { TODO test after save implemented
                            //     self.updateViews(); // TODO update views to update textboxes had to be added
                            // });
                        } else {
                            // self.updateViews();
                        }
                    } );
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( self.apqTaskPlanGridContainer );
            self.isModified = true;
            // self.saveTaskPlans( true ); TODO test after save implemented
        };
        // gridConfig.forceIsoDateParsing = false; todo check
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

            if (e.data.isHeader === "T") {
                e.rowElement.css('background-color', 'lightgray');
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };

        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            // check if locking done
            // if (this.domain.lockedSn != this.apqRecord.apqsn) {
            //     super.lockCa(this.apqRecord.apqsn);
            // }
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            self.isModified = true;
            let d = $.Deferred();
            e.cancel = d.promise();
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": self.userData.businessUnit
                };
                self.apqTaskPlanService.validateAssignToData( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            self.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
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
        gridConfig.stateStoring = initGridStateStoring(self, self.caTaskPlanGridContainer, self.caTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTaskPlanGridContainer, self.caTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    // APQ Task Plan Grid Section
    deleteTasks() {
        let dataGrid = getGridInstance(this.apqTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.apqTaskPlanGridData.indexOf(row);
            this.apqTaskPlanGridData.splice(selectedRowIndex, 1);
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
        let unSortedList = angular.copy(this.apqTaskPlanGridData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.apqTaskPlanGridData = angular.copy(sortedList);
        this.saveTaskPlans();
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row && row.isHeader == 'T') {
            this.showMessageBox('A_RISK_ASSESSMENT_EVALUATION_REQUIRED_FOR_THIS_TASK_CODE', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (row) {
            row.taskReopening = row.taskComplete;
            row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
            this.saveTaskPlans();
        }
    }

    saveTaskPlans() {
        let deferred = this.$q.defer();

        let errorMsg = "";
        this.apqTaskPlanGridData.forEach(row => {
            if (this.domain.apqData.apqType.reqTaskActionDueDate == 'T' && !this.isNullOrEmpty(row.assignTo) && this.isNullOrEmpty(row.dateActionDue)) {
                errorMsg += ", " + row.taskCode;
            }
        });
        if (errorMsg.length > 0) {
            errorMsg = errorMsg.slice(2);
            let errorMsg = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE").replace("%1%", errorMsg);
            this.showMessageBox(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                deferred.resolve(false);
            });
        } else {
            let request = {
                "apqsn":              this.apqRecord.apqsn,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "recordBusinessUnit": this.apqRecord.businessUnit,
                "apqTaskPlans":       this.apqTaskPlanGridData,
            };

            this.apqTaskPlanService.saveApqTaskPlans(request).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.resolve(false);
                } else {
                    this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                    deferred.resolve(true);
                }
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
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
        }
        let row = self.getSelectedRow();
        if (row != null) {
            self.isDataModified = true;
            row.isTaskDescTextRevised = 'T';
            row.taskDescText = self.taskDescText;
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
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
        }
        let row = self.getSelectedRow();
        if (row != null) {
            self.isDataModified = true;
            row.isTaskResultsTextRevised = 'T';
            row.taskResultsText = self.taskResultsText;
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
    }

    saveTaskDescriptionAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isDataModified = true;
            row.attachGrpTaskDesc = attachmentGrp;
        }
    }

    saveTaskResultsAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isDataModified = true;
            row.attachGrpTaskResults = attachmentGrp;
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
        this.apqTaskCodeGridConfig = this.getApqTaskCodeGridConfig();
        angular.element('#ApqTaskCodeModal').modal('show');
    }

    getApqTaskCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getApqTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode":     "multiple",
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
            let apqTaskCodeRowData = e.data;
            this.apqTaskCodeAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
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
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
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
        this.insertTask(selectedRows, lastSequence);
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
                "taskPlanMtsn":          0,
                "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                "isTaskPlanTextRevised": this.apqTaskCodeText ? "T" : "F",
                "taskPlanText":          this.apqTaskCodeText,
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
                "escsn":                 1
            };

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
        let rows = gridGetSelectedRowsData(this.apqTaskPlanGridContainer);
        return rows;
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid() {
        this.taskPlanTemplateUpper = [];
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
            }
        });
        angular.element('#ApqTaskPlanTemplateModal').modal('show');
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            this.apqTaskTemplateText = '';
            let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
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
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                let apqTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                if (apqTaskCodeRowData) {
                    this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            let apqTaskCodeRowData = e.data;
            this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadApqTaskTemplateMemoText(e);
        };
        return gridConfig;
    }

    loadApqTaskTemplateMemoText(e) {
        var self = this;
        e.currentSelectedRowKeys.forEach(function (rowData) {
            let apqTaskTemplateTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if (apqTaskTemplateTextReqDto.mtsn != null && apqTaskTemplateTextReqDto.mtsn != 0) {
                self.apqTaskPlanService.getMemoText(apqTaskTemplateTextReqDto).then(data => {
                    self.apqTaskTemplateText = data.text;
                });
            } else {
                self.apqTaskTemplateText = '';
            }
        });
    }

    insertTaskUsingTemplate() {
        angular.element('#ApqTaskPlanTemplateModal').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let selectedRowsCopy = angular.copy(this.taskPlanTemplateLower);
        this.insertTask(selectedRowsCopy, lastSequence);
    }

    navBackToApqProcessing() {
        this.$state.go('app.advproductquality.apqprocessing');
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
                    for ( var dataIndex = Math.min( targetSequence, draggingSequence ) + 1; dataIndex < Math.max( targetSequence, draggingSequence ); dataIndex++ ) {
                        self.apqTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                    }
                    self.apqTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                    self.apqTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                }
            }
        } );
    }

    draggingAllowed(self, draggingIndex, targetIndex) {
        let index;
        for (index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
            if (self.apqTaskPlanGridData[index].isHeader === "T") {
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
                    // this.resetRevisionFlag(); todo dont think necessary still check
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
            }
            //todo check login done
            // if (this.domain.lockedSn != this.apqRecord.apqsn) {
            //     super.lockapq(this.apqRecord.apqsn);
            // }
        }
    }
}

export default ApqTaskPlanController;
