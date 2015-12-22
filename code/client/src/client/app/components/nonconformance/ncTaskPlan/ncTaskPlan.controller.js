'use strict';
import $log from 'hlog';

class NcTaskPlanController {
    constructor($log, NCTaskPlanService, $stateParams, $state) {
        this.name = 'ncTaskPlan';
        this.$log = $log;
        NcTaskPlanController.prototype.$state = $state;
        NcTaskPlanController.prototype.$stateParams = $stateParams;
        this.ncStatus = this.$stateParams.ncStatus;
        this.ncNumber = this.$stateParams.ncNumber;
        NcTaskPlanController.prototype.skillLevels = null;
        NcTaskPlanController.prototype.dispositionCauseDescription = 'Rework to Description'; 
        NcTaskPlanController.prototype.resultsReadOnly = true;
        NcTaskPlanController.prototype.ncTaskPlanService = NCTaskPlanService; 
        this.getNCTaskPlan();
        /*
        this.gridDataSourceConfiguration = {
           
            store: [
                {
                    taskCode: 'T1',
                    description: 'First Task',
                    taskSequence: 1,
                    ncLetter: 'A',
                    taskComplete: true,
                    inspectionComplete: true,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '11/21/2015',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T2',
                    description: 'Second Task',
                    taskSequence: 2,
                    ncLetter: 'A',
                    taskComplete: true,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T3',
                    description: 'Third Task',
                    taskSequence: 1,
                    ncLetter: 'A',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T4',
                    description: 'Fourth Task',
                    taskSequence: 1,
                    ncLetter: 'B',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T5',
                    description: 'Fifth Task',
                    taskSequence: 1,
                    ncLetter: 'B',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T6',
                    description: 'Sixth Task',
                    taskSequence: 9,
                    ncLetter: 'C',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T7',
                    description: 'Seventh Task',
                    taskSequence: 5,
                    ncLetter: 'F',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                },
                {
                    taskCode: 'T8',
                    description: 'Eigth Task',
                    taskSequence: 1,
                    ncLetter: 'P',
                    taskComplete: false,
                    inspectionComplete: false,
                    assignedTo: 'Santa',
                    dateActionDue: '11/23/2015',
                    dateExtended: '',
                    completedBy: 'mjk1234',
                    dateInspected: '',
                    inspectedBy: 'Santa'
                }
            ]
        };
        */
    }

    navToEditNc(e) {
        this.$state.go("app.nonconformance.ncclosure");
    }

    get gridConfiguration() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'taskCode',
                caption: 'Task Code',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: "center",
                dataField: 'description',
                caption: 'Description',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: "center",
                dataField: 'taskSequence',
                caption: 'Task Sequence',
                allowEditing: false,
                cssClass: 'readonly',
                width: 70,
                dataType: 'number'
            }, {
                alignment: "center",
                dataField: 'ncLetter',
                caption: 'NC Letter',
                allowEditing: false,
                cssClass: 'readonly',
                width: 50,
                dataType: 'string'
            }, {
                alignment: "center",
                dataField: 'taskComplete',
                caption: 'Task Complete',
                allowEditing: false,
                cssClass: (NcTaskPlanController.prototype.$stateParams.ncStatus === 'WCL' && NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData === 'T') ? '' : 'readonly',
                width: 65,
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'inspectComplete',
                caption: 'Inspection Complete',
                allowEditing: false,
                cssClass: (NcTaskPlanController.prototype.$stateParams.ncStatus === 'WCL' && NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData === 'T') ? '' : 'readonly',
                width: 68,
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'assignedTo',
                caption: 'Assigned To',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }, {
                alignment: "center",
                dataField: 'dateActionDue',
                caption: 'Date Action Due',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: "center",
                dataField: 'dateExtended',
                allowEditing: false,
                cssClass: 'readonly',
                caption: 'Date Extended'
            }, {
                alignment: "center",
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: "center",
                dataField: 'dateInspected',
                caption: 'Date Inspected',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'date'
            }, {
                alignment: "center",
                dataField: 'inspectedBy',
                caption: 'Inspected By',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'string'
            }

        ];
        let result = {

            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceConfiguration,
            editing: {
                editMode: 'cell',
                editEnabled: true
            },
            paging: {pageSize: 5},
            rowAlternationEnabled: true,
            selection: {mode: 'single'},
            wordWrapEnabled: true,
            onCellClick: this.onCellClick,
            onRowClick: function (e) {
                var data = e.key;
                NcTaskPlanController.prototype.dispositionCode = data.disposition;
                NcTaskPlanController.prototype.dispositionCauseDescription = data.disLongDesc;
                NcTaskPlanController.prototype.resultsReadOnly = data.taskComplete === 'T' || data.inspectComplete === 'T';
                NcTaskPlanController.prototype.ncTaskPlanService.getMemoText({businessUnit:'DEM', masterBusinessUnit:'MBU', mtsn:data.taskPlanMtsn, moduleType: 'NC', rStatus: 'A'}).then(data=>{
                    NcTaskPlanController.prototype.memoText = data.text;
                    });
            }
        };
        return result;
    }

    onCellClick(clickedCell){
        if(NcTaskPlanController.prototype.$stateParams.ncStatus !== 'WCL' || NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData !== 'T' ){
            return;
        }
        let column = clickedCell.column;
        let dataField = column.dataField;
        let data = clickedCell.data;

        $log.info('clickedCell.. dataField ',dataField,' data ',angular.toJson(data));

        if (angular.equals(dataField,'inspectComplete')){
            if(data.taskPlanType === 'I' || data.taskPlanType === 'B'){
                if(data.skillLevel == null || NcTaskPlanController.prototype.skillLevels.indexOf(data.skillLevel) != -1){
                    clickedCell.data.inspectComplete = !clickedCell.data.inspectComplete;
                    if(clickedCell.data.inspectComplete) {
                        clickedCell.data.dateInspected = new Date();
                        clickedCell.data.inspectedBy = NcTaskPlanController.prototype.$state.$current.locals.globals.userService.loginId;
                    }else{
                        clickedCell.data.dateInspected = '';
                        clickedCell.data.inspectedBy = '';
                    }
                }
                else{
                    window.alert("This " + data.skillLevel + " is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.");
                }
            }
        }else if (angular.equals(dataField,'taskComplete')) {
            if(data.taskPlanType === 'T' || data.taskPlanType === 'B'){
                if(data.skillLevel == null || NcTaskPlanController.prototype.skillLevels.indexOf(data.skillLevel) != -1){
                    debugger;
                    clickedCell.data.taskComplete = !clickedCell.data.taskComplete;
                    if(clickedCell.data.taskComplete) {
                        clickedCell.data.dateCompleted = new Date();
                        clickedCell.data.completedBy = NcTaskPlanController.prototype.$state.$current.locals.globals.userService.loginId;
                    }else{
                        clickedCell.data.dateCompleted = '';
                        clickedCell.data.completedBy = '';
                    }
                }
                else{
                    window.alert("This " + data.skillLevel + " is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.");
                }
            }
        }else{
            $log.info('Not processing cellclick for dataField: ',dataField);
        }

    }
    getNCTaskPlan(){
        NcTaskPlanController.prototype.ncTaskPlanService.getNonconformanceTask().then(data=> {
        NcTaskPlanController.prototype.skillLevels = data.skillLevels;
        this.gridDataSourceConfiguration = data.taskPlanData;
        this.ncGridConfiguration = this.gridConfiguration;
        });
    }
}

export default NcTaskPlanController;
