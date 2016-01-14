'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'

class NcTaskPlanController extends NonConformanceController {
    constructor(ncTaskPlanService, $stateParams, $state, dataService, $q) {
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
        if (!$stateParams.nonconformCloseResponseDto) {
            throw 'Missing nonconformCloseResponseDto in NcTaskPlanController';
        }

        //On the top of the view the NC Number, Status and Disposition and the adjacent text field are all read only.  The Disposition Task Instructions text area is also read only.
        this.nonconformCloseResponseDto = $stateParams.nonconformCloseResponseDto;

        this.allowEditKeyTaskData = this.nonconformCloseResponseDto.data.allowEditKeyTaskData;
        this.autoCloseAfterTaskPlan = this.nonconformCloseResponseDto.data.ncType.autoCloseAfterTaskPlan;
        this.ncNumber = this.nonconformCloseResponseDto.data.ncnumber;
        this.ncStatus = this.nonconformCloseResponseDto.data.ncStatus;
        this.dispositionTaskInstructions = 'null dispositionTaskInstructions ';
        this.results = 'null results';

        this.$state = $state;

        this.skillLevels = null;

        // bound to TaskPlanDataDto.disLongDesc
        this.dispositionCauseDescription = 'null dispositionCauseDescription';

        this.resultsReadOnly = true;
        this.ncTaskPlanService = ncTaskPlanService;

        this.getNCTaskPlan();
    }
    navToEditNc() {
        this.navigateToClosure(this.ncList);
    }
    get gridConfiguration() {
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
            editing: {
                editMode: 'cell',
                editEnabled: true
            },
            paging: { pageSize: 5 },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            onSelectionChanged: function(e) {
                //If navigating from one selection to another, send modifications from previously selected row to the database.
                if (e.currentDeselectedRowKeys.length > 0) {
                    this.vm.setNCTaskPlan(e.currentDeselectedRowKeys[0]);
                }
            },
            wordWrapEnabled: true,
            onCellClick: this.onCellClick,
            onRowClick: function(e) {
                //As the user navigates from row to row on the grid the view will update based on the grid row selected.
                //The Dispostion Task Instruction memo text area and Attachment bar will update.
                //Call getMemoText service using the taskPlanMtsn, businessUnit, moduleTpe = 'NC' and rStatus = 'A'. (getMemoText Issue 31035 - attachments will be handled by issue 31036)

                //Dealing with a bug where editing a cell on cell click will cause e.key == null.
                const data = e.key;
                this.vm.dispositionCode = data.disposition;
                this.vm.dispositionCauseDescription = data.disLongDesc;
                this.vm.resultsReadOnly = data.taskCompleteBool === true || data.inspectCompleteBool === true;

                const memoRequestDto = new MemoRequestDto();
                memoRequestDto.moduleType = 'NC';
                memoRequestDto.mtsn = data.taskPlanMtsn;
                memoRequestDto.rStatus = 'A';

                this.vm.ncTaskPlanService.getMemoText(memoRequestDto)
                    .then(data => {
                        this.vm.dispositionTaskInstructionsText = data.text;
                    });
            }
        };
        return result;
    }
    onCellClick(clickedCell) {
        //Set the selected row to the row of the clicked cell. Not doing this automatically for some reason.
        $('#gridContainer').dxDataGrid('instance').selectRowsByIndexes(clickedCell.row.dataIndex);

        //checking if the checkboxes are editable. Setting this in grid configuration was causing checkboxes to be modified when they shouldn't be.
        if (this.vm.ncStatus !== 'WCL' || this.vm.allowEditKeyTaskData !== 'T') {
            return;
        }
        let column = clickedCell.column;
        let dataField = column.dataField;
        let data = clickedCell.data;

        $log.info('clickedCell.. dataField ', dataField, ' data ', data);

        /************************************************************************
         Checking multiple conditions before allowing checkboxes to be toggled.
         ************************************************************************/
        if (angular.equals(dataField, 'inspectCompleteBool')) {
            if (data.taskPlanType === 'I' || data.taskPlanType === 'B') {

                if (data.skillLevel == null || this.vm.skillLevels.indexOf(data.skillLevel) != -1) {
                    clickedCell.data.inspectCompleteBool = !clickedCell.data.inspectCompleteBool;

                    if (clickedCell.data.inspectCompleteBool) {
                        clickedCell.data.dateInspected = new Date();
                        clickedCell.data.inspectedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                    } else {
                        clickedCell.data.dateInspected = '';
                        clickedCell.data.inspectedBy = '';
                    }
                    //Would make more of a mess to check if original state equals current state, so if this cell is ever modified, update.
                    clickedCell.data.updateDateInspected = true;
                } else {
                    window.alert(`This ${data.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`);
                }
            }
        } else if (angular.equals(dataField, 'taskCompleteBool')) {
            if (data.taskPlanType === 'T' || data.taskPlanType === 'B') {

                if (data.skillLevel == null || this.vm.skillLevels.indexOf(data.skillLevel) !== -1) {
                    clickedCell.data.taskCompleteBool = !clickedCell.data.taskCompleteBool;
                    if (clickedCell.data.taskCompleteBool) {
                        clickedCell.data.dateCompleted = new Date();

                        clickedCell.data.completedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                    } else {
                        clickedCell.data.dateCompleted = '';
                        clickedCell.data.completedBy = '';
                    }
                    //Would make more of a mess to check if original state equals current state, so if this cell is ever modified, update.
                    clickedCell.data.updateDateCompleted = true;
                } else {
                    window.alert(`This ${data.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`);
                }
            }
        } else {
            $log.info('Not processing cellclick for dataField: ', dataField);
        }

    }
    getNCTaskPlan() {
        //The view will call the server task plan method using the current logged in users'
        //"loginID" (jpc) and
        //"businessUnit" ('DEM')
        //"ncsn" (12225)

        this.ncTaskPlanService.getNonconformanceTask(this.nonconformCloseResponseDto)
            .then(nonconformanceTaskLoadResponseDtoData => {
                //nonconformanceTaskLoadResponseDtoData.skillLevels = []; // List<String>
                //nonconformanceTaskLoadResponseDtoData.taskPlanData = []; // List<TaskPlanDataDTO>
                //nonconformanceTaskLoadResponseDtoData.approvalGroups = []; // List<String>

                this.skillLevels = nonconformanceTaskLoadResponseDtoData.skillLevels;
                for (let i = 0; i < nonconformanceTaskLoadResponseDtoData.taskPlanData.length; i++) {
                    //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskCompleteBool = (nonconformanceTaskLoadResponseDtoData.taskPlanData[i].taskComplete === 'T' ? true : false);
                    nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectCompleteBool = (nonconformanceTaskLoadResponseDtoData.taskPlanData[i].inspectComplete === 'T' ? true : false);
                }
                this.gridDataSourceConfiguration = nonconformanceTaskLoadResponseDtoData.taskPlanData;
                this.ncGridConfiguration = this.gridConfiguration;
            });
    }
    setNCTaskPlan(data) {
        $log.info('setNCTaskPlan data', data);

        data.businessUnit = this.dataService.getUser().getUserData().loginId;
        data.updateDateInspected = (data.updateDateInspected) ? true : false;
        data.updateDateCompleted = (data.updateDateCompleted) ? true : false;

        //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
        data.taskComplete = (data.taskCompleteBool === true ? 'T' : 'F');
        data.inspectComplete = (data.inspectCompleteBool === true ? 'T' : 'F');

        data.resultsText = (this.dispositionTaskInstructionsText == null ? '' : this.dispositionTaskInstructionsText);
        data.resultsText = (this.dispositionTaskInstructionsText == null ? '' : this.dispositionTaskInstructionsText);
        data.resultsText = (this.dispositionTaskInstructionsText == null ? '' : this.dispositionTaskInstructionsText);

        this.ncTaskPlanService.setNonconformanceTask(data).then(response => {
            return;
        });
    }
}

export default NcTaskPlanController;


//On the top of the view the NC Number, Status and Disposition and the adjacent text field are all read only.  The Disposition Task Instructions text area is also read only.

//The Disposition field is bound to the "disposition" value from the query.
//The description text field to the right of Disposition is bound to the "disLongDesc" value.





//The Results memo text area and Attachment bar will update.
// Call getMemoText service using the resultMtsn, businessUnit, moduleTpe = 'NC' and rStatus = 'A'. getMemoText is defined on Issue 31035 - attachments will be handled by issue 31036)

//The Task Complete and Inspection Complete grid column cells will become editable based on this logic.
//            If taskPlanType = 'T' then
//Set the Task Complete column to editable.  Set the Inspection Complete column read only.
//            If taskPlanType = 'I' then
//Set the Task Complete column to read only.  Set the Inspection Complete column to editable.
//            If taskPlanType = 'B' then
//Set the Task Complete column to editable.  Set the Inspection Complete column to editable.

//        The Results text area will not be allowed to be edited if taskComplete or inspectComplete = 'T'.

//    When the user makes an edit to a grid row:
//When the user attempts to edit a row the users “Skill Levels” will be evaluated and if the Task Plan task has a skill level (meaning skillLevel is not '') will be evaluated to allow edit as needed with the proper warning that the user does not have the required Skill Level for this Task Plan task.  The user information gathered during login will have a list of Skill Levels.  If the users list does not have the skill level required for the task then the user is prevented from editing that row on the grid and a message is displayed.  The message is "This {skillLevel} is not allowed.  You have not been assigned the required Skill Level or the required Skill Level has expired.".

//        If the user checks the Task Complete checkbox then set completedBy to current users loginId.  Next set updateDateCompleted to true so the server can update the date and time for the dateCompleted field.
//        If the user un-checks the Task Complete checkbox then clear the dateCompleted and completedBy fields.
//        If the user checks the Inspection Complete checkbox then set inspectedBy to current users loginId.  Next set updateDateInspected to true so the server can update the date and time for the dateInspected field.
//        If the user un-checkes the Inspection Complete checkbox then clear inspectedBy and dateInspected fields.
//-------------------------------------------------------------------At this point-------------------------------------------------------------------------
//    Also on grid row navigation, save any updates to the grid or Results memo (text area).
//        Set isResultTextRevised  = 'T' if the Result text was changed.

//        Increment the revision field by 1.

//        On the call to save the data, send Result text with task plan.  The save request DTO will contain these fields. ncTaskPlanPK, businessUnit, ncsn, updateDateCompleted, updateDateInspected, isResultTextRevised, revision, taskComplete, completedBy, inspectComplete and inspectedBy.

//        The server will return back ncTaskPlanPK, resultMtsn, dateCompleted and dateInspected so the view can update it's display.

//    When the User presses the OK button
//        Save any unsaved changes to the grid or Results text.

//        If autoCloseAfterTaskPlan = 'T' then determine if the Task Plan is complete.  Loop through all the Task Plan rows and evaulate each row that if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T' and if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.

//            If all rows pass this condition then the Task Plan is complete and return back to the calling form (NC Closure screen) that the Task Plan is complete.  (i.e. taskPlanComplete = true).
