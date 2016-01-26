'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import lodash from 'lodash';

class NcTaskPlanController extends NonConformanceController {
    constructor(ncTaskPlanService, $stateParams, $state, dataService, $q) {
        $log.info('NcTaskPlanController::constructor');
        //Task Plan View Logic
        //The NC Close screen, which is the calling form, will pass to this NC Task Plan view it's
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

        super('ncTaskPlan', dataService, $state, $q);
        this.dataService = dataService;
        this.$state = $state;

        if (!$stateParams.nonconformCloseResponseDto) {
            throw 'Missing nonconformCloseResponseDto in NcTaskPlanController';
        }

        if (!$stateParams.nonconformanceListDto) {
            throw 'Missing nonconformanceListDto in NcTaskPlanController';
        }

        this.nonconformCloseResponseDto = $stateParams.nonconformCloseResponseDto;
        this.nonconformanceListDto = $stateParams.nonconformanceListDto;

        //On the top of the view the NC Number, Status and Disposition and the adjacent text field are all read only.  The Disposition Task Instructions text area is also read only.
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

        this.isAutoCloseAfterTaskPlan = this.nonconformCloseResponseDto.ncType.autoCloseAfterTaskPlan.toLowerCase() === 't';
        this.results = null;

        this.skillLevels = null;
        this.ncTaskPlanService = ncTaskPlanService;
        this.ncGridConfiguration = null;
        this.gridDataSourceConfiguration = null;
        this.getNCTaskPlan();
    }
    changeRow(data) {

    }
    getNCTaskPlan() {
        $log.info('NcTaskPlanController::getNCTaskPlan');
        this.ncTaskPlanService.getNonconformanceTask(this.nonconformCloseResponseDto)
            .then(nonconformanceTaskLoadResponseDtoData => {
                this.skillLevels = nonconformanceTaskLoadResponseDtoData.skillLevels;
                for (let i = 0; i < nonconformanceTaskLoadResponseDtoData.taskPlanData.length; i++) {
                    //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskCompleteBool = (nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskComplete === 'T' ? true : false);
                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskCompleteOriginal = nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskComplete;

                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectCompleteBool = (nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectComplete === 'T' ? true : false);
                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectCompleteOriginal = nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectComplete;

                    //nonconformanceTaskLoadResponseDtoData.taskPlanData[i].resultsTextOriginal = nonconformanceTaskLoadResponseDtoData.taskPlanData[i].resultsText;
                }
                this.gridDataSourceConfiguration = nonconformanceTaskLoadResponseDtoData.taskPlanData;
                this.ncGridConfiguration = this.gridConfiguration;
            });
    }
    get gridConfiguration() {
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
                dataField: 'description',
                caption: 'Description',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'taskSequence',
                caption: 'Task Sequence',
                allowEditing: false,
                cssClass: 'readonly',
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
                dataField: 'taskCompleteBool',
                caption: 'Task Complete',
                allowEditing: false,
                // If allowEditKeyTaskData = 'T' and ncStatus = 'WCL' then the Task Complete and Inspection Complete grid columns are editable.
                // Else those two columns are read only.
                cssClass: (this.ncStatus === 'WCL' && this.allowEditKeyTaskData === 'T') ? '' : 'readonly',
                width: 65,
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'inspectCompleteBool',
                caption: 'Inspection Complete',
                allowEditing: false,
                // If allowEditKeyTaskData = 'T' and ncStatus = 'WCL' then the Task Complete and Inspection Complete grid columns are editable.
                // Else those two columns are read only.
                cssClass: (this.ncStatus === 'WCL' && this.allowEditKeyTaskData === 'T') ? '' : 'readonly',
                width: 68,
                dataType: 'boolean'
            }, {
                alignment: 'center',
                dataField: 'assignedTo',
                caption: 'Assigned To',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'dateActionDue',
                caption: 'Date Action Due',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: 'center',
                dataField: 'dateExtended',
                allowEditing: false,
                cssClass: 'readonly',
                caption: 'Date Extended'
            }, {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: 'center',
                dataField: 'dateInspected',
                caption: 'Date Inspected',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: 'center',
                dataField: 'inspectedBy',
                caption: 'Inspected By',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }
        ];
        const result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceConfiguration,
            editing: { mode: 'cell', allowUpdating: true },
            onCellClick: this.onCellClick,
            onRowClick: this.onRowClick,
            onSelectionChanged: this.onSelectionChanged,
            onContentReady: this.onContentReady,
            paging: { pageSize: 5 },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            wordWrapEnabled: true
        };
        return result;
    }
    isInspectionCompleteEditable(taskPlanType) {
        switch (taskPlanType) {
        case 'T':
            return false;
        case 'I':
            return true;
        case 'B':
            return true;
        default:
            $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
            return false;
        }
    }
    isTaskCompleteEditable(taskPlanType, blah) {
        //The Task Complete and Inspection Complete grid column cells will become editable based on this logic.
        //  If taskPlanType = 'T' then
        //      Set the Task Complete column to editable.
        //      Set the Inspection Complete column read only.
        //  If taskPlanType = 'I' then
        //      Set the Task Complete column to read only.
        //      Set the Inspection Complete column to editable.
        //  If taskPlanType = 'B' then
        //      Set the Task Complete column to editable.
        //      Set the Inspection Complete column to editable.
        $log.info('isTaskCompleteEditable', taskPlanType);
        if (!taskPlanType) {
            return false;
        }

        if (this.ncStatus.toLowerCase() === 'wcl' && this.isAllowEditKeyTaskData) {
            switch (taskPlanType) {
            case 'T':
                return true;
            case 'I':
                return false;
            case 'B':
                return true;
            default:
                $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                return false;
            }
        } else {
            return false;
        }
    }
    isTaskPlanComplete() {
        //If autoCloseAfterTaskPlan = 'T'
        if (this.isAutoCloseAfterTaskPlan) {
            $log.info('AutoCloseAfterTaskPlan');
            //then determine if the Task Plan is complete.
            //  Loop through all the Task Plan rows and evaulate each row that
            //      if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T' and
            //      if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.
            //If all rows pass this condition then the Task Plan is complete.
            // return back to the calling form (NC Closure screen) that the Task Plan is complete.  (i.e. taskPlanComplete = true).


            // If any of the task plans and inspections are not checked then the task plan is not complete
            // https://lodash.com/docs#every
            // Checks if predicate returns truthy for all elements of collection.
            // Iteration is stopped once predicate returns falsey. The predicate is invoked with three arguments: (value, index|key, collection).
            const val = lodash.every(this.gridDataSourceConfiguration,
                function(value, key, collection) {
                    const taskPlanType = value.taskPlanType.toLowerCase();
                    const isTaskComplete = (taskPlanType === 't' || taskPlanType === 'b') ? value.taskCompleteBool : true;
                    const isInspectionComplete = (taskPlanType === 'i' || taskPlanType === 'b') ? value.inspectCompleteBool : true;
                    return (isTaskComplete && isInspectionComplete);
                });
            $log.info('is the task plan complete?', val);
            return val;
        } else {
            $log.info('Do not AutoCloseAfterTaskPlan');
            return null;
        }
    }
    loadNonGridFieldsBasedOffOfRowData(data) {
        this.dispositionCode = data.disposition;
        this.dispositionCauseDescription = data.disLongDesc;
        $log.info('disposition data', [data.disposition, data.disLongDesc]);

        // The Results text area will not be allowed to be edited if taskComplete or inspectComplete = 'T'.
        this.resultsMemoIsReadOnly = data.taskCompleteBool || data.inspectCompleteBool;
        $log.info('resultsMemoIsReadOnly', this.resultsMemoIsReadOnly);

        //The Dispostion Task Instruction memo text area and...
        // TODO: Attachment bar will update.
        //taskPlanMtsn

        this.ncTaskPlanService.getMemoText(data.taskPlanMtsn)
            .then(response => {
                this.dispositionTaskInstructionsMemo = response.text;
            });

        //The Results memo text area and ...
        // TODO: Attachment bar will update.
        //resultMtsn,
        this.ncTaskPlanService.getMemoText(data.resultMtsn)
            .then(response => {
                this.resultsMemo = this.resultsMemoOriginal = response.text;
            });
    }
    onCellClick(clickedCell) {
        $log.info('NcTaskPlanController::onCellClick', clickedCell);
        const column = clickedCell.column;
        const dataField = column.dataField;
        const data = clickedCell.data;
        if (dataField !== 'inspectCompleteBool' && dataField !== 'taskCompleteBool') {
            return;
        }

        //NOTE: cellClick fires before rowClick.
        //http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Events/?version=15_2&approach=AngularJS#cellClick
        $log.info('onCellClick', clickedCell);
        //if (!clickedCell.row || !clickedCell.row.dataIndex) {
        //    return;
        //}

        //Set the selected row to the row of the clicked cell. Not doing this automatically for some reason.
        //$('#gridContainer').dxDataGrid('instance').selectRowsByIndexes(clickedCell.row.dataIndex);

        //checking if the checkboxes are editable. Setting this in grid configuration was causing checkboxes to be modified when they shouldn't be.
        if (this.vm.ncStatus !== 'WCL' || this.vm.allowEditKeyTaskData !== 'T') {
            $log.info('checkboxes are NOT editable');
            return;
        } else {
            $log.info('checkboxes are editable');
        }

        $log.info('clickedCell: dataField, data ', [dataField, data]);

        // When the user makes an edit to a grid row:
        // When the user attempts to edit a row the users "Skill Levels" will be evaluated
        //  if the Task Plan task has a skill level (meaning skillLevel is not '') will be evaluated to allow edit as needed with the proper warning that the user does not have the required Skill Level for this Task Plan task.
        // The user information gathered during login will have a list of Skill Levels.
        // If the users list does not have the skill level required for the task then the user is prevented from editing that row on the grid and a message is displayed.
        // The message is "This {skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.".
        const hazSkillz = data.skillLevel == null || (this.vm.skillLevels.indexOf(data.skillLevel) > 0);

        /************************************************************************
         Checking multiple conditions before allowing checkboxes to be toggled.
         ************************************************************************/
        if (hazSkillz) {
            $log.info('user has appropriate skill level');
        } else {
            $log.warn('user does not have appropriate skill level', [data.skillLevel, this.vm.skillLevels]);
            // TODO show warning
            //window.alert(`This ${data.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`);
        }

        //The Task Complete and Inspection Complete grid column cells will become editable based on this logic.
        //  If taskPlanType = 'T' then
        //      Set the Task Complete column to editable.
        //      Set the Inspection Complete column read only.
        //  If taskPlanType = 'I' then
        //      Set the Task Complete column to read only.
        //      Set the Inspection Complete column to editable.
        //  If taskPlanType = 'B' then
        //      Set the Task Complete column to editable.
        //      Set the Inspection Complete column to editable.
        const isTaskCompleteEditable = function(taskPlanType) {
            switch (taskPlanType) {
            case 'T':
                return true;
            case 'I':
                return false;
            case 'B':
                return true;
            default:
                $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                return false;
            }
        };
        const isInspectionCompleteEditable = function(taskPlanType) {
            switch (taskPlanType) {
            case 'T':
                return false;
            case 'I':
                return true;
            case 'B':
                return true;
            default:
                $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
                return false;
            }
        };

        if (angular.equals(dataField, 'inspectCompleteBool')) {
            if (isInspectionCompleteEditable(data.taskPlanType)) {
                if (hazSkillz) {
                    clickedCell.data.inspectCompleteBool = !clickedCell.data.inspectCompleteBool;
                    if (clickedCell.data.inspectCompleteBool) {
                        // If the user checks the Inspection Complete checkbox then set inspectedBy to current users loginId.
                        clickedCell.data.inspectedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                        clickedCell.data.inspectComplete = 'T';
                        // Next set updateDateInspected to true so the server can update the date and time for the dateInspected field.
                        //Would make more of a mess to check if original state equals current state, so if this cell is ever modified, update.
                        clickedCell.data.updateDateInspected = true;
                    } else {
                        //If the user un-checkes the Inspection Complete checkbox then clear inspectedBy and dateInspected fields.
                        clickedCell.data.dateInspected = '';
                        clickedCell.data.inspectedBy = '';
                        clickedCell.data.inspectComplete = 'F';
                    }
                } else {
                    window.alert(`This ${data.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`);
                }
            } else {
                $log.info('InspectionComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else if (angular.equals(dataField, 'taskCompleteBool')) {
            if (isTaskCompleteEditable(data.taskPlanType)) {
                if (hazSkillz) {
                    clickedCell.data.taskCompleteBool = !clickedCell.data.taskCompleteBool;
                    if (clickedCell.data.taskCompleteBool) {
                        // If the user checks the Task Complete checkbox then set completedBy to current users loginId.
                        clickedCell.data.completedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                        clickedCell.data.taskComplete = 'T';
                    } else {
                        // If the user un-checks the Task Complete checkbox then clear the dateCompleted and completedBy fields.
                        clickedCell.data.dateCompleted = '';
                        clickedCell.data.completedBy = '';
                        clickedCell.data.taskComplete = 'F';
                    }
                } else {
                    window.alert(`This ${data.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`);
                }
            } else {
                $log.info('TaskComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else {
            $log.info('Not processing cellclick for dataField: ', dataField);
        }

    }
    onClickOk() {
        $log.info('NcTaskPlanController::navToEditNc');
        // TODO call save on currently selected row
        this.navigateToClosure();
    }
    onContentReady(e) {
        $log.info('NcTaskPlanController::onContentReady', e);
        const selectedRowKeys = e.component.getSelectedRowKeys();
        if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
            e.component.selectRowsByIndexes(0);
        }
        $log.info('selected row data', e.component.getSelectedRowsData()[0]);
        const data = e.component.getSelectedRowsData()[0];
        this.vm.loadNonGridFieldsBasedOffOfRowData(data);
    }
    onRowClick(e) {
        // get the memos for the selected row
        // set readonly flag for result memo
        // set header values

        //As the user navigates from row to row on the grid the view will update based on the grid row selected.
        //The Dispostion Task Instruction memo text area and Attachment bar will update.
        //Call getMemoText service using the taskPlanMtsn, businessUnit, moduleTpe = 'NC' and rStatus = 'A'. (getMemoText Issue 31035 - attachments will be handled by issue 31036)

        // if the current index is the incoming index then
        $log.info('NcTaskPlanController:: onRowClick: e, this.vm', [e, this.vm]);

        //if (e.data) {
        //
        //    this.vm.loadNonGridFieldsBasedOffOfRowData(e.data);
        //} else {
        //
        //    this.vm.loadNonGridFieldsBasedOffOfRowData(e.component.getSelectedRowsData()[0]);
        //}

    }
    onSelectionChanged(e) {
        // save changes and upgrade deselected row
        // Save Data
        //this.saveData(e.selectedRowsData[0]);
        // Change Row
        //this.changeRow(e.selectedRowsData[0]);
        //
        //return;
        $log.info('NcTaskPlanController::onSelectionChanged e', e);
        //If navigating from one selection to another, send modifications from previously selected row to the database.
        if (e.currentDeselectedRowKeys.length > 0) {
            var deselectedRow = e.currentDeselectedRowKeys[0];
            $log.info('onSelectionChanged away from: ', e.currentDeselectedRowKeys);
            //if (!deselectedRow.updateDateCompleted &&
            //    !deselectedRow.updateDateInspected &&
            //    this.vm.resultsMemo === this.vm.resultsMemoOriginal) {
            //    $log.info("nothing has changed so don't call the server");
            //    return;
            //}

            // taskPlanDto
            this.vm.saveData(deselectedRow);
            //        .then(nonconformanceTaskSaveResponseDto => {
            //            if (!deselectedRow) {
            //                //
            //            }
            //            if (!nonconformanceTaskSaveResponseDto) {
            //                return;
            //            }
            //            $log.info('onSelectionChanged', [nonconformanceTaskSaveResponseDto, e]);

            //            deselectedRow.tpsn = nonconformanceTaskSaveResponseDto.tpsn;
            //            deselectedRow.resultMtsn = nonconformanceTaskSaveResponseDto.resultMtsn;
            //            deselectedRow.dateCompleted = nonconformanceTaskSaveResponseDto.dateCompleted;
            //            deselectedRow.dateInspected = nonconformanceTaskSaveResponseDto.dateInspected;

            //            //this.vm.getNCTaskPlan();
            //        });
            //} else {
            //    $log.info('onSelectionChanged away from nothing apparently');
            //}

            if (e.data) {

                this.vm.loadNonGridFieldsBasedOffOfRowData(e.data);
            } else {

                this.vm.loadNonGridFieldsBasedOffOfRowData(e.component.getSelectedRowsData()[0]);
            }
        }
    }
    saveData(taskPlanDto) {
        $log.info('NcTaskPlanController::saveData taskPlanDto', taskPlanDto);
        const resultsText = this.resultsMemo;
        const resultsMemoOriginal = this.resultsMemoOriginal;
        return null;
        return this.ncTaskPlanService.setNonconformanceTask(taskPlanDto, resultsText, resultsMemoOriginal)
            .then(responseData => {
                $log.error('saveData Result [responseData, taskPlanDto]', [responseData, taskPlanDto]);

                taskPlanDto.tpsn = responseData.tpsn;
                taskPlanDto.resultMtsn = responseData.resultMtsn;
                taskPlanDto.dateCompleted = responseData.dateCompleted;
                taskPlanDto.dateInspected = responseData.dateInspected;

                // this.gridDataSourceConfiguration.
            });
    }
}

export default NcTaskPlanController;


//The Results memo text area and Attachment bar will update.
//Call getMemoText service using the resultMtsn, businessUnit, moduleTpe = 'NC' and rStatus = 'A'. getMemoText is defined on Issue 31035 - attachments will be handled by issue 31036)


//-------------------------------------------------------------------At this point-------------------------------------------------------------------------
// Also on grid row navigation, save any updates to the grid or Results memo (text area).
// Set isResultTextRevised  = 'T' if the Result text was changed.

// Increment the revision field by 1.

// On the call to save the data, send Result text with task plan.
// The save request DTO will contain these fields:
//  ncTaskPlanPK
//  businessUnit
//  ncsn
//  updateDateCompleted
//  updateDateInspected
//  isResultTextRevised
//  revision
//  taskComplete
//  completedBy
//  inspectComplete
//  inspectedBy

// The server will return back ncTaskPlanPK, resultMtsn, dateCompleted and dateInspected so the view can update it's display.

// When the User presses the OK button
// Save any unsaved changes to the grid or Results text.
// If autoCloseAfterTaskPlan = 'T' then determine if the Task Plan is complete.
// Loop through all the Task Plan rows and evaluate each row that
// if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T'
// if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.

// If all rows pass this condition then the Task Plan is complete and
// return back to the calling form (NC Closure screen) that the Task Plan is complete.  (i.e. taskPlanComplete = true).
