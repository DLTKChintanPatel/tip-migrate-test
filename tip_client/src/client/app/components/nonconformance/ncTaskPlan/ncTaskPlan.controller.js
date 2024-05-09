'use strict';
import $log from '../../../../hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import lodash from 'lodash';

var nctpc;

class NcTaskPlanController extends NonConformanceController {
    constructor(ncTaskPlanService, $stateParams, $state, dataService, $q, $scope, $timeout) {
        super('ncTaskPlan', dataService, $state, $q, $scope);
        $log.info('NcTaskPlanController::constructor');

        //Task Plan View Logic
        //The NC Close screen, which is the�calling form, will pass to this NC Task Plan view it's
        //Nonconformance number
        //  nonconformCloseResponseDto.ncNumber
        //sequence number
        //  nonconformCloseResponseDto.ncsn
        //NC Status "ncStatus"
        //  nonconformCloseResponseDto.ncStatus
        //"allowEditKeyTaskData"
        //  nonconformCloseResponseDto.allowEditKeyTaskData
        //"statusForTaskEmail" -- appears to never be used
        //  nonconformCloseResponseDto.
        //"autoCloseAfterTaskPlan" values.
        //  nonconformCloseResponseDto.ncType.autoCloseAfterTaskPlan
        //"allowTaskPlanWoSkill"
        //  nonconformCloseResponseDto.allowTaskPlanWoSkill

        this.dataService = dataService;
        this.$state = $state;
        this.timeout = $timeout;

        nctpc = this;

        this.user = this.dataService.getUser();
        this.userData = this.user.getUserData();
        $log.info("userData: ", this.userData);

        this.getNcPwadmin();
      
        if (!$stateParams.nonconformCloseResponseDto) {
            throw 'Missing nonconformCloseResponseDto in NcTaskPlanController';
        }

        if (!$stateParams.nonconformanceListDto) {
            throw 'Missing nonconformanceListDto in NcTaskPlanController';
        }

        this.nonconformCloseResponseDto = $stateParams.nonconformCloseResponseDto;
        this.nonconformanceListDto = $stateParams.nonconformanceListDto;
        this.recordIsViewOnly = $stateParams.isViewOnly;   //Parent form indicates we are in a read-only state. e.x. nc close record lock failure. 
        this.ncLetter = $stateParams.ncLetter;
        this.ncLineNumber = $stateParams.ncLineNumber;
                
        this.isRowUpdated = false;
        this.currentRowIsReadOnly = false;
        
        this.warningMessage = "";
        this.selectTask = false;
        
        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        
        this.resultAttachSettings = {
            isViewOnly: !this.recordIsViewOnly,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);

        //On the top of the view the NC Number, Status and Disposition and the adjacent text field are all read only. �The Disposition Task Instructions text area is also read only.
        //The Disposition field is bound to the "disposition" value from the query.
        //The description text field to the right of Disposition is bound to the "disLongDesc" value.
        // Top Bar
        this.ncNumber = this.nonconformCloseResponseDto.ncnumber;
        this.ncStatus = this.nonconformCloseResponseDto.ncStatus;
        this.dispositionCode = null;
        // bound to TaskPlanDataDto.disLongDesc
        this.dispositionCauseDescription = null;

        // bottom text boxes
        this.dispositionTaskInstructionsMemo = null;
        this.resultsMemo = null;
        this.resultsMemoOriginal = null;
        this.resultsMemoIsReadOnly = true;

        this.allowEditKeyTaskData = this.nonconformCloseResponseDto.allowEditKeyTaskData;
        this.isAllowEditKeyTaskData = this.nonconformCloseResponseDto.allowEditKeyTaskData.toLowerCase() === 't';
        this.allowTaskPlanWoSkill = this.nonconformCloseResponseDto.allowTaskPlanWoSkill;

        this.isAutoCloseAfterTaskPlan = this.nonconformCloseResponseDto.ncType.autoCloseAfterTaskPlan.toLowerCase() === 't';
        this.results = null;

        this.skillLevels = null;
        this.ncTaskPlanService = ncTaskPlanService;
        this.ncGridConfiguration = null;
        this.gridDataSourceConfiguration = null;
        
        //JPC 4/10/16 ID#31953 red-borders
        this.focusId = "";
        this.validations = {
            resultsMemo: {
                required: false,
                invalid: false,
                tooltip: ""
            }
        }        
        
        this.getNCTaskPlan();
                
        super.activate();
    }
    
    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            const currentRow = this.getCurrentlySelectedRow();
            this.saveData(currentRow);
            this.ncTaskPlanService.unlock(this.nonconformCloseResponseDto);             
        }
        if (eventType === "unloadHandler") {
            if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc) {
                this.instructionAttachSettings.viewingDoc = false;
                this.resultAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                const currentRow = this.getCurrentlySelectedRow();
                //There can be only one call to the server, so the unlock and logout will be done with the saveData call.
                this.saveData(currentRow, true);    //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event. 
                doLogout = false;
            }               
        }        
        return doLogout;        
    }

    getNcPwadmin() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "securityGroups": this.userData.securityGroups
        }
        let self = this;
        if (!this.ncPwadmin) {
            this.dataService.getNonconformancePwadmin(params).then( result => {
                $log.info("getNonconformancePwadmin result: ", result);
                let data = result.data;
                if (data.message) {
                    $log.info(data.message);
                } else {
                    self.ncPwadmin = data.ncPwadmin;
                }
            });
        }

    }
    
    
        
    getNCTaskPlan() {
        $log.info('NcTaskPlanController::getNCTaskPlan');
        this.ncTaskPlanService.getNonconformanceTask(this.nonconformCloseResponseDto, this.ncLetter, this.ncLineNumber)
            .then(nonconformanceTaskLoadResponseDtoData => {
                this.skillLevels = nonconformanceTaskLoadResponseDtoData.skillLevels;
                this.gridDataSourceConfiguration = nonconformanceTaskLoadResponseDtoData.taskPlanData;
                this.ncGridConfiguration = this.getGridConfiguration();
                this.setupRedborders();  //JPC 4/11/16 ID#31953 Setup red-border validations.
            });
    }
    
    getGridConfiguration() {
        $log.info('NcTaskPlanController::gridConfiguration');
        
        //Grid column field mapping to the inital query.
        //Column Caption, variable name
        //Task Code,        taskCode
        //Description,      taskDesc
        //Task Sequence,    taskSequence
        //NC Letter,        ncLetter
        //Task Complete,    taskComplete
        //Inspection Complete, inspectComplete
        //Assigned To,      assignTo
        //Date Action Due,  dateActionDue
        //Date Extended,    dateExtended
        //Completed By,     completedBy
        //Date Inspected,   dateInspected
        //Inspected by,     inspectedBy
        const gridColumns = [
            {
                alignment: 'center',
                dataField: 'taskCode',
                caption: 'Task Code',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'taskDesc',
                caption: 'Description',
                allowEditing: true,
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'taskSequence',
                caption: 'Task Sequence',
                allowEditing: true,
                width: 70,
                dataType: 'number'
            }, {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: 'NC Letter',
                allowEditing: false,
                cssClass: 'readonly',
                width: 50,
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'ncLineNumber',
                caption: 'Line Number',
                allowEditing: false,
                cssClass: 'readonly',
                width: 50,
                dataType: 'number'
            },{
                alignment: 'center',
                dataField: 'taskCompleteBool',
                caption: 'Task Complete',
                allowEditing: true,
                width: 65,           
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'inspectCompleteBool',
                caption: 'Inspection Complete',
                allowEditing: true,
                width: 68,
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'assignTo',
                caption: 'Assigned To',
                allowEditing: true,
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'dateActionDue',
                caption: 'Date Action Due',
                allowEditing: true,
                dataType: 'date'
            }, {
                alignment: 'center',
                dataField: 'dateExtended',
                allowEditing: false,
                cssClass: 'readonly',
                caption: 'Date Extended',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'dateInspected',
                caption: 'Date Inspected',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'inspectedBy',
                caption: 'Inspected By',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }
        ];

        let gridConfiguration = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceConfiguration,
            editing: { mode: 'cell', allowUpdating: !this.recordIsViewOnly },
            onCellClick: this.onCellClick,
            onSelectionChanged: this.onSelectionChanged,
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'nctaskplan');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'nctaskplan',e)                    ;
                }
            },
            onContentReady: this.onContentReady,
            onRowUpdated: this.rowUpdated,
            onEditingStart: this.editingStart,
            onEditorPreparing: this.editorPreparing,
            onCellPrepared: this.onCellPrepared,
            paging: { pageSize: 5 },
            //rowAlternationEnabled: true,
            selection: { mode: 'single' },
            wordWrapEnabled: true
        };
        return gridConfiguration;
    }
    
    loadNonGridFieldsBasedOffOfRowData(data) {
        $log.info('loadNonGridFieldsBasedOffOfRowData', data);
        this.dispositionCode = data.disposition;
        this.dispositionCauseDescription = data.disLongDesc;
        $log.info('disposition data', [data.disposition, data.disLongDesc]);
        
        this.instructionAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
        this.resultAttachSettings.attachmentGrp = data.attachGrpResult;

        // The Results text area will not be allowed to be edited if taskComplete or inspectComplete = 'T'.  And if the whole form is read-only. 
        this.resultsMemoIsReadOnly = data.taskCompleteBool || data.inspectCompleteBool || this.recordIsViewOnly || this.currentRowIsReadOnly || (this.ncStatus !== 'WCL' && this.ncPwadmin.allowEditKeyTaskData === 'T');
        $log.info('resultsMemoIsReadOnly', this.resultsMemoIsReadOnly);
        
        this.resultAttachSettings.isViewOnly = this.resultsMemoIsReadOnly;
    }
    
    rowUpdated(e) {
        $log.info('updating row');
        this.vm.isRowUpdated = true;
    }
    
    editingStart(e) {
        if (this.vm.currentRowIsReadOnly) {
            e.cancel = true;
        } else if (this.vm.recordIsViewOnly) {
            e.cancel = true;
        } else if (nctpc.ncPwadmin.allowEditKeyTaskData == 'T' && nctpc.ncStatus != 'WCL') {       
            e.cancel = true;
        } else {
            e.cancel = true;
            //mwi 5/3/2016 #32488 - changed the handling for allowEditKeyTaskdata. It is used to allow editting when the status is not WCL.  
            // if ((this.vm.ncStatus === 'WCL' || this.vm.allowEditKeyTaskData == 'T')) {
            if (e.column.dataField === 'inspectCompleteBool' && e.data.inspectCompleteIsEditable) {
                e.cancel = false;
            }
            if (e.column.dataField === 'taskCompleteBool' && e.data.taskCompleteIsEditable) {
                e.cancel = false;
            }
            if (e.column.dataField === 'taskDesc' && nctpc.ncPwadmin.allowEditDescTaskPlan === 'T') {
                e.cancel = false;
            }
            if (e.column.dataField === 'assignTo' && nctpc.ncPwadmin.allowEditAssignedTo === 'T') {
                e.cancel = false;
            }
            if (e.column.dataField === 'dateActionDue') {
                e.cancel = false;
            }
            if (e.column.dataField === 'taskSequence' && nctpc.ncPwadmin.allowTaskPlanSequence === 'T') {
                e.cancel = false;
            }
            // }
        }
        $log.info("editingStart cancel = ", e.cancel);
    }

    editorPreparing(e) {
        $log.info("editorPreparing: ", e);
        if (this.vm.recordIsViewOnly || this.vm.currentRowIsReadOnly) {
            e.editorOptions.disabled = true;
            return;
        } else if ((this.vm.ncStatus !== 'WCL' && this.vm.allowEditKeyTaskData === 'T')) {
            e.editorOptions.disabled = true;
            return;
        }
        if (e.dataField == "taskCompleteBool" && e.parentType == "dataRow") {
            if (e.row.data.taskCompleteBool) {
                if (nctpc.ncPwadmin.allowRemoveTaskComplete != 'T') {
                    e.editorOptions.disabled = true;

                } else if (nctpc.ncPwadmin.allowTaskEditOutOfSeq != 'T') {
                    // get following to make sure it's unchecked
                    let idx = e.component.getRowIndexByKey(e.row.key) + 1;
                    if (idx < nctpc.gridDataSourceConfiguration.length) {
                        let next = nctpc.gridDataSourceConfiguration[idx];
                        if (next.taskCompleteBool || next.inspectCompleteBool) {
                            e.editorOptions.disabled = true;
                        }
                    }
                }  else {
                    let idx = e.component.getRowIndexByKey(e.row.key) + 1;
                    for (let i = idx; i < nctpc.gridDataSourceConfiguration.length; i++) {
                        let next = nctpc.gridDataSourceConfiguration[i];
                        if ( next.taskCompleteBool || next.inspectCompleteBool) {
                            if (next.preventPriorTaskEditSeq !== 'N') {
                                let check = false;
                                switch(e.row.key.preventPriorTaskEditSeq) {
                                    case "W":
                                        if (this.vm.ncStatus === 'WCL') {
                                            check = true;
                                        }
                                        break;
                                    case "D":
                                        if (this.vm.ncStatus === 'WD') {
                                            check = true;
                                        }
                                        break;
                                    default:
                                        if (this.vm.ncStatus === 'WCL' || this.vm.ncStatus === 'WD') {
                                            check = true;
                                        }
                                        break;
                                }
                                if (check) {
                                    e.editorOptions.disabled = true;
                                    break;
                                }
                            }
                        } else {
                            break;
                        }
                    }
                }
            } else {
                if (nctpc.ncPwadmin.allowMarkTaskComplete != 'T') {
                    e.editorOptions.disabled = true;
                } else if (nctpc.ncPwadmin.allowTaskEditOutOfSeq != 'T') {
                    // get row index to check previous item...
                    let idx = e.component.getRowIndexByKey(e.row.key);
                    for (let i = idx; i > 0; i--) {
                        let prev = nctpc.gridDataSourceConfiguration[i - 1];
                        let complete = nctpc.checkCompleted(prev.taskPlanType, prev.taskCompleteBool, prev.inspectCompleteBool);
                        if (!complete) {
                            e.editorOptions.disabled = true;
                            break;
                        }
                    }
                } else if (e.row.key.preventPriorTaskEditSeq != 'N') {
                    let checkPrev = false;
                    switch(e.row.key.preventPriorTaskEditSeq) {
                        case "W":
                            if (this.vm.ncStatus === 'WCL') {
                                checkPrev = true;
                            }
                            break;
                        case "D":
                            if (this.vm.ncStatus === 'WD') {
                                checkPrev = true;
                            }
                            break;
                        default:
                            if (this.vm.ncStatus === 'WCL' || this.vm.ncStatus === 'WD') {
                                checkPrev = true;
                            }
                            break;
                    }
                    if (checkPrev) {
                        let idx = e.component.getRowIndexByKey(e.row.key) - 1;
                        for (let i = idx; i >= 0; i--) {
                            let prev = nctpc.gridDataSourceConfiguration[i];
                            let complete = nctpc.checkCompleted(prev.taskPlanType, prev.taskCompleteBool, prev.inspectCompleteBool);
                            if (!complete) {
                                e.editorOptions.disabled = true;
                                break;
                            }
                        }
                    }
                }
            }
        }
        if (e.dataField == "inspectCompleteBool" && e.parentType == "dataRow") {
            if (e.row.data.inspectCompleteBool) {
                if (nctpc.ncPwadmin.allowRemoveTaskComplete != 'T') {
                    e.editorOptions.disabled = true;
                } else if (nctpc.ncPwadmin.allowTaskEditOutOfSeq != 'T') {
                    // get following to make sure it's unchecked
                    let idx = e.component.getRowIndexByKey(e.row.key) + 1;
                    if (idx < nctpc.gridDataSourceConfiguration.length) {
                        let next = nctpc.gridDataSourceConfiguration[idx];
                        if (next.taskCompleteBool || next.inspectCompleteBool) {
                            e.editorOptions.disabled = true;
                        }
                    }
                } else {
                    let idx = e.component.getRowIndexByKey(e.row.key) + 1;
                    for (let i = idx; i < nctpc.gridDataSourceConfiguration.length; i++) {
                        let next = nctpc.gridDataSourceConfiguration[i];
                        if ( next.taskCompleteBool || next.inspectCompleteBool) {
                            if (next.preventPriorTaskEditSeq !== 'N') {
                                let check = false;
                                switch(e.row.key.preventPriorTaskEditSeq) {
                                    case "W":
                                        if (this.vm.ncStatus === 'WCL') {
                                            check = true;
                                        }
                                        break;
                                    case "D":
                                        if (this.vm.ncStatus === 'WD') {
                                            check = true;
                                        }
                                        break;
                                    default:
                                        if (this.vm.ncStatus === 'WCL' || this.vm.ncStatus === 'WD') {
                                            check = true;
                                        }
                                        break;
                                }
                                if (check) {
                                    e.editorOptions.disabled = true;
                                    break;
                                }
                            }
                        } else {
                            break;
                        }
                    }
                }
            } else {
                if (nctpc.ncPwadmin.allowMarkInspectComplete != 'T') {
                    e.editorOptions.disabled = true;
                } else if (nctpc.ncPwadmin.allowTaskEditOutOfSeq != 'T') {
                    // get row index to check previous item...
                    let idx = e.component.getRowIndexByKey(e.row.key);
                    for (let i = idx; i > 0; i--) {
                        let prev = nctpc.gridDataSourceConfiguration[i - 1];
                        let complete = nctpc.checkCompleted(prev.taskPlanType, prev.taskCompleteBool, prev.inspectCompleteBool);
                        if (!complete) {
                            e.editorOptions.disabled = true;
                            break;
                        }
                    }
                } else if (e.row.key.preventPriorTaskEditSeq != 'N') {
                    let checkPrev = false;
                    switch(e.row.key.preventPriorTaskEditSeq) {
                        case "W":
                            if (this.vm.ncStatus === 'WCL') {
                                checkPrev = true;
                            }
                            break;
                        case "D":
                            if (this.vm.ncStatus === 'WD') {
                                checkPrev = true;
                            }
                            break;
                        default:
                            if (this.vm.ncStatus === 'WCL' || this.vm.ncStatus === 'WD') {
                                checkPrev = true;
                            }
                            break;
                    }
                    if (checkPrev) {
                        let idx = e.component.getRowIndexByKey(e.row.key) - 1;
                        for (let i = idx; i >= 0; i--) {
                            let prev = nctpc.gridDataSourceConfiguration[i];
                            let complete = nctpc.checkCompleted(prev.taskPlanType, prev.taskCompleteBool, prev.inspectCompleteBool);
                            if (!complete) {
                                e.editorOptions.disabled = true;
                                break;
                            }
                        }
                    }
                }
            }
        }
        if (e.dataField == "taskDesc" && e.parentType == "dataRow") {
            if (nctpc.ncPwadmin.allowEditDescTaskPlan !== 'T') {
                e.editorOptions.disabled = true;
            }
        }
        if (e.dataField == "taskSequence" && e.parentType == "dataRow") {
            if (nctpc.ncPwadmin.allowTaskPlanSequence !== 'T') {
                e.editorOptions.disabled = true;
            } else {
                e.editorOptions.disabled = false;
            }
        }
        if (e.dataField == "assignTo" && e.parentType == "dataRow") {
            if (nctpc.ncPwadmin.allowEditAssignedTo !== 'T') {
                e.editorOptions.disabled = true;
            } else if ( this.vm.ncStatus !== 'WCL' && nctpc.ncPwadmin.allowEditKeyTaskData === 'T') {
                // Allow edit of key task planning data only at WCL
                e.editorOptions.disabled = true;
            }
        }
        if (e.dataField == "dateActionDue" && e.parentType == "dataRow") {
            if ( this.vm.ncStatus !== 'WCL' && nctpc.ncPwadmin.allowEditKeyTaskData === 'T') {
                // Allow edit of key task planning data only at WCL
                e.editorOptions.disabled = true;
            }
        }

    }

    onCellPrepared(e) {
        if (e.rowType == "data") {
            if (e.column.dataField === 'inspectCompleteBool') {
                if (e.data.inspectCompleteIsEditable) { 
                    e.cellElement.addClass('ge-blue-background'); 
                } else {
                    e.cellElement.empty();                    
                }
            }
            if (e.column.dataField === 'taskCompleteBool') {
                if (e.data.taskCompleteIsEditable) { 
                    e.cellElement.addClass('ge-blue-background'); 
                } else {
                    e.cellElement.empty();                    
                }
            }
            if (e.column.dataField === 'taskDesc') {
                if (nctpc.ncPwadmin.allowEditDescTaskPlan !== 'T') {
                    e.cellElement.addClass('readonly');
                }
            }
            if (e.column.dataField === 'taskSequence') {
                if (nctpc.ncPwadmin.allowTaskPlanSequence !== 'T') {
                    e.cellElement.addClass('readonly');
                }
            }
            if (e.column.dataField === 'assignTo') {
                if (nctpc.ncPwadmin.allowEditAssignedTo !== 'T') {
                    e.cellElement.addClass('readonly');
                }
            }
        }        
    }

    onCellClick(e) {
        this.vm.selectTask = true;
        $log.info('NcTaskPlanController::onCellClick', e);
        var currentRow = e.component.getSelectedRowKeys()[0];

        if (currentRow && (e.data.ncTaskPlanPk !== currentRow.ncTaskPlanPk)) {
            e.component.selectRows(e.key);
        }

        const column = e.column;
        const dataField = column.dataField;
        const data = e.data;
        // if (dataField !== 'inspectCompleteBool' && dataField !== 'taskCompleteBool') {
        //     return;
        // }

        //NOTE: cellClick fires before rowClick.
        //http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Events/?version=15_2&approach=AngularJS#cellClick
        $log.info('onCellClick', e);

        $log.info('e: dataField, data ', [dataField, data]);

        //mob 4/5/16 # 32249/32250: skillLevels is the list of valid Skill Levels (obtained, non-expired).
        //if selectedTaskPlan.skillLevel is null, it means user doesn't need be check for any expired skills.
        //if selectedTaskPlan.skillLevel is NOT null, then it should be one of the skill in skillLevels to be considered as valid.
        const hasSkillz = (data.skillLevel == null) || (this.vm.skillLevels.indexOf(data.skillLevel) >= 0);

        if (angular.equals(dataField, 'inspectCompleteBool')) {
            if (data.inspectCompleteIsEditable) {
                //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
                if (hasSkillz || this.vm.allowTaskPlanWoSkill == '2') {
                    if (e.data.inspectCompleteBool) {

                        e.data.inspectedBy = this.vm.$state.$current.locals.globals.userService.userData.loginId;
                        e.data.inspectComplete = 'T';
                        e.data.updateDateInspected = true;
                    } else {
                        e.data.dateInspected = '';
                        e.data.inspectedBy = '';
                        e.data.inspectComplete = 'F';
                    }
                    this.vm.isRowUpdated = true;
                } else {
                    e.data.inspectCompleteBool = false;
                    this.vm.isRowUpdated = false;
                }
                $log.info("isRowUpdated: ", this.vm.isRowUpdated);
            } else {
                $log.warn('InspectionComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else if (angular.equals(dataField, 'taskCompleteBool')) {
            if (data.taskCompleteIsEditable) {
                //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
                if (hasSkillz || this.vm.allowTaskPlanWoSkill == '2') {
                    if (e.data.taskCompleteBool) {
                        e.data.completedBy = this.vm.$state.$current.locals.globals.userService.userData.loginId;
                        e.data.taskComplete = 'T';
                    } else {
                        e.data.dateCompleted = '';
                        e.data.completedBy = '';
                        e.data.taskComplete = 'F';
                    }
                    this.vm.isRowUpdated = true;
                } else {
                    e.data.taskCompleteBool = false;
                    this.vm.isRowUpdated = false;
                }
                $log.info("isRowUpdated: ", this.vm.isRowUpdated);
            } else {
                $log.warn('TaskComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else {
            let ridx = e.rowIndex;
            e.component.editCell(ridx, dataField);
            $log.info('Edit cellclick for dataField: ', dataField);
        }
    }

    checkCompleted(taskPlanType, taskCompleteBool, inspectCompleteBool) {
        let complete = false;
        switch(taskPlanType) {
            case 'I':
                if (inspectCompleteBool) {
                    complete = true;
                }
                break;
            case 'T':
                if (taskCompleteBool) {
                    complete = true;
                }
                break;
            default:
                if (taskCompleteBool && inspectCompleteBool) {
                    complete = true;
                }
                break;
        }
        return complete;
    }

    getCurrentlySelectedRow() {
        var row = null;
        let rows = null;
        let dataGrid;
        try {
            dataGrid = $('#gridContainer').dxDataGrid('instance');
            dataGrid.saveEditData().then( () => {
                rows = dataGrid.getSelectedRowsData();  
            });
        } catch (e) {
            $log.error('saveInspection: Error getting current grid row. ',e);
        }
        if (!rows || rows.length === 0) {
            $log.error('there should always be a selected row');
        } else {
            row = rows[0];
        }
        return row;
    }
    
    onClickOk() {
        // When the User presses the OK button
        // Save any unsaved changes to the grid or Results text.
        // If autoCloseAfterTaskPlan = 'T' then determine if the Task Plan is complete.
        // Loop through all the Task Plan rows and evaluate each row that
        // if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T'
        // if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.

        // If all rows pass this condition then the Task Plan is complete and
        // return back to the calling form (NC Closure screen) that the Task Plan is complete. �(i.e. taskPlanComplete = true).
        //mwi 4/11/2016 #32251 We need to check that the row has been updated before we try to save.  If no changes have been made,
        //there is no reason to save.  This causes unneeded revision changes and causes the completed/inspected dates to clear out. 
        $("#gridContainer").dxDataGrid('instance').saveEditData().then( () => {
            let currentRow = this.getCurrentlySelectedRow();
            this.timeout( () => {}, 0).then( () => {
                if(this.isRowUpdated){
                    this.saveData(currentRow).then(response => {
                        this.ncTaskPlanService.isTaskPlanComplete(this.gridDataSourceConfiguration, this.isAutoCloseAfterTaskPlan, this.nonconformCloseResponseDto).then(planComplete => {
                            if (planComplete) {
                                this.navigateToClosure(null, true);
                            } else {
                                this.navigateToClosure();
                            }
                        })
                    })
                }else{
                    this.ncTaskPlanService.isTaskPlanComplete(this.gridDataSourceConfiguration, this.isAutoCloseAfterTaskPlan, this.nonconformCloseResponseDto).then(planComplete => {
                        if (planComplete) {
                            this.navigateToClosure(null, true);
                        } else {
                        	this.navigateToClosure();
                        }
                    })  
                } 
             });
        });

               
    }
        
    onContentReady(e) {
        $log.info('NcTaskPlanController::onContentReady', e);
        let selectedRowKeys = e.component.getSelectedRowKeys();
        if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
            e.component.selectRowsByIndexes(0);
        }
        let data = e.component.getSelectedRowsData()[0];
        $log.info('selected row data', data);
        this.vm.loadNonGridFieldsBasedOffOfRowData(data);

        if (data.inspectComplete != data.inspectCompleteOriginal) {
            this.vm.isRowUpdated = true;
        }
        if (data.taskComplete != data.taskCompleteOriginal) {
            this.vm.isRowUpdated = true;
        }
    }
    
    onSelectionChanged(e) {
        //JPC 4/11/16 ID#31953 reset validation state. 
        for (var obj in this.vm.validations) {
            this.vm.validations[obj].invalid = false;
            this.vm.validations[obj].tooltip = ""
        };

        //After Edit validations:
        if (this.vm.ncStatus != 'WCL' && this.vm.ncPwadmin.allowEditKeyTaskData === 'T') {
            this.vm.resultsMemoIsReadOnly = true;
        } else {
            this.vm.resultsMemoIsReadOnly = false;
        }
        if (!this.vm.recordIsViewOnly && this.vm.resultsMemoIsReadOnly && (e.currentDeselectedRowKeys.length > 0)) { 
            let prevKey = e.currentDeselectedRowKeys[0];
            if (this.vm.nonconformCloseResponseDto.ncType.mustEnterTaskResults != "N") {
                if (!this.vm.resultsMemo && (prevKey.taskCompleteBool || prevKey.inspectCompleteBool)) {
                    this.vm.validations.resultsMemo.invalid = true;
                    this.vm.validations.resultsMemo.tooltip = "Please enter in a Results Comment.";
                    this.vm.focusId = "resultsMemo";
                    this.vm.warningMessage = "Please enter in a Results Comment for Task Code ".concat(prevKey.taskCode);
                    angular.element('#warningMess').modal('show');   
                    //$("#gridContainer").dxDataGrid('instance').selectRows(prevKey, false);                        
                }
            }
        }

        this.vm.currentRowIsReadOnly = false;
        $log.info('NcTaskPlanController::onSelectionChanged e', e);        
        this.selectedTaskPlan = e.selectedRowsData[0];
        
        //mob 4/5/16 # 32249/32250: skillLevels is the list of valid Skill Levels (obtained, non-expired).
        //if selectedTaskPlan.skillLevel is null, it means user doesn't need be check for any expired skills.
        //if selectedTaskPlan.skillLevel is NOT null, then it should be one of the skill in skillLevels to be considered as valid.
        let hasSkillz = this.selectedTaskPlan && !this.selectedTaskPlan.skillLevel;
        if (this.selectedTaskPlan && this.selectedTaskPlan.skillLevel) {
            if (this.vm.skillLevels.indexOf(this.selectedTaskPlan.skillLevel) >= 0){
                hasSkillz = true;
            }

        }
        //const hasSkillz = (this.selectedTaskPlan.skillLevel == null) || (this.selectedTaskPlan && this.vm.skillLevels.indexOf(this.selectedTaskPlan.skillLevel) >= 0);
        
        //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
        if (hasSkillz  || this.vm.allowTaskPlanWoSkill == '2') {
            $log.info('user has appropriate skill level');
        } else {
            this.vm.currentRowIsReadOnly = true;   
            this.vm.resultAttachSettings.isViewOnly = true;                                      
            if (this.vm.selectTask || (this.vm.gridDataSourceConfiguration.length == 1 && this.selectedTaskPlan && ((this.selectedTaskPlan.taskCompleteIsEditable && !this.selectedTaskPlan.taskCompleteBool) || (this.selectedTaskPlan.inspectCompleteIsEditable && !this.selectedTaskPlan.inspectCompleteBool)))) {  //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                $log.info('user does not have appropriate skill level', [this.selectedTaskPlan.skillLevel, this.vm.skillLevels]);
                this.vm.warningMessage = `This ${this.selectedTaskPlan.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                angular.element('#warningMess').modal('show');
            }
        }

        $log.info("isRowUpdated: ", this.vm.isRowUpdated);
        let self = this;
        $("#gridContainer").dxDataGrid('instance').saveEditData().then( () => {
            $log.info('onSelectionChanged: selected data', this.selectedTaskPlan);
            $log.info('NcTaskPlanController::onSelectionChanged this.gridDataSourceConfiguration', this.vm.gridDataSourceConfiguration);
            this.vm.timeout(() => {
                if (e.currentDeselectedRowKeys.length > 0 && this.vm.isRowUpdated == true && !this.skipRowSaving) {
                    const deselectedRow = e.currentDeselectedRowKeys[0];
                    const deselectedRowIndex = $("#gridContainer").dxDataGrid("instance").getRowIndexByKey(deselectedRow);
                    $log.info('onSelectionChanged away from: ', e.currentDeselectedRowKeys);
                    this.vm.saveData(deselectedRow).then(data => {
                        if(data){
                            if (e.data) {
                                this.vm.loadNonGridFieldsBasedOffOfRowData(e.data);
                            } else {
                                this.vm.loadNonGridFieldsBasedOffOfRowData(e.component.getSelectedRowsData()[0]);
                            }
                            this.vm.isRowUpdated = false;
                        }else{
                            //On navigating back to previous row grid call onSelectionChanged again
                            //Don't save current row
                            this.skipRowSaving = true;
                            //Take user back to previous row if data doesn't save on row change
                            e.component.selectRowsByIndexes([deselectedRowIndex]);
                        }
                    });
                }else{
                    this.skipRowSaving = false;
                }
                const data = this.selectedTaskPlan;
                this.vm.ncTaskPlanService.getMemoText(data.taskPlanMtsn)
                    .then(response => {
                        self.vm.dispositionTaskInstructionsMemo = response.memoHtml;
                        
                         let htmlText = response.memoHtml;
                        let wrapped = $("<div>" + htmlText + "</div>");
                        wrapped.find("meta").remove();
                        wrapped.find("title").remove();
        
                         self.vm.dispositionTaskInstructionsMemo = self.dispositionTaskInstructionsMemo = wrapped.html();
                         $("#dispositionTaskInstructionsMemo").html(self.vm.dispositionTaskInstructionsMemo);
                    });
                this.vm.ncTaskPlanService.getMemoText(data.resultMtsn)
                    .then(response => {
                        this.resultsMemo = this.resultsMemoOriginal = response.text;
                        if (this.vm) {
                            this.vm.resultsMemo = this.vm.resultsMemoOriginal = response.text;
                        }
                    });  
            }, 0);
        });
                      
        //$('#gridContainer').dxDataGrid('instance').columnOption("inspectCompleteBool", "allowEditing", this.selectedTaskPlan.inspectCompleteIsEditable);
        //$('#gridContainer').dxDataGrid('instance').columnOption("taskCompleteBool", "allowEditing", this.selectedTaskPlan.taskCompleteIsEditable);
        
    }
    
    saveResultAttach(attachmentGrp) {
        let currentRow = this.getCurrentlySelectedRow(); 
        currentRow.attachGrpResult = attachmentGrp;
        this.isRowUpdated = true;
        this.saveData(currentRow);   
        this.isRowUpdated = false;
    }
    
    saveData(taskPlanDto, cleanup) {
        $log.info('NcTaskPlanController::saveData taskPlanDto', taskPlanDto);
        const resultsText = this.resultsMemo;
        const resultsMemoOriginal = this.resultsMemoOriginal;

        return this.ncTaskPlanService.setNonconformanceTask(taskPlanDto, resultsText, resultsMemoOriginal, cleanup)
            .then(responseData => {
                //If responseData is null that means there is no response from server
                if(responseData){
                    $log.info('saveData Result [responseData, taskPlanDto]', [responseData, taskPlanDto]);
                    taskPlanDto.tpsn = responseData.tpsn;
                    taskPlanDto.taskCompleteOriginal = taskPlanDto.taskComplete;       //JPC 4/14/16 ID#32374 Set original values after save.
                    taskPlanDto.inspectCompleteOriginal = taskPlanDto.inspectComplete;
                    if (responseData.resultMtsn !== 0) {
                        taskPlanDto.resultMtsn = responseData.resultMtsn;
                    }
                    if (responseData.dateCompleted) {
                        taskPlanDto.dateCompleted = responseData.dateCompleted;
                    }
                    if (responseData.dateInspected) {
                        taskPlanDto.dateInspected = responseData.dateInspected;
                    }
                    return responseData;
                }else{
                    //Return null to the caller to display warnin if any.
                    return responseData;
                }
            });
    }
    //JPC 4/11/16 ID#31953 set red-borders on required fields using types/setup parameters and business rules. 
    setupRedborders() {
        let canEdit = !this.recordIsViewOnly;

        let r = this.nonconformCloseResponseDto.ncType.mustEnterTaskResults != "N";
        this.validations.resultsMemo.required = r && canEdit;
    }      
    clickHideMessage() {
        angular.element('#warningMess').modal('hide'); 
        if (this.focusId) { //JPC 4/11/16 ID#31953 set focus for validation.        
            $('#'+this.focusId).focus();
            this.focusId = "";
        }              
    }
    
}

export default NcTaskPlanController;
