'use strict';
import $log from 'hlog';

class NcTaskPlanController {
    constructor($log, NCTaskPlanService, $stateParams, $state) {
        this.name = 'ncTaskPlan';
        this.$log = $log;
        this.$state = $state;
        NcTaskPlanController.prototype.$stateParams = $stateParams;
        NcTaskPlanController.prototype.nctaskplanservice = NCTaskPlanService; 
        this.getNCTaskPlan();
        this.ncStatus = this.$stateParams.ncStatus;
        this.ncNumber = this.$stateParams.ncNumber;
        NcTaskPlanController.prototype.dispositionCode = this.$stateParams.dispositionCode;
        NcTaskPlanController.prototype.dispositionCauseDescription = this.$stateParams.dispositionCauseDescription; 
        NcTaskPlanController.prototype.ResultsReadOnly = true;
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
                allowEditing: NcTaskPlanController.prototype.$stateParams.ncStatus === 'WCL' && NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData === 'T',
                width: 65,
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'inspectionComplete',
                caption: 'Inspection Complete',
                allowEditing: NcTaskPlanController.prototype.$stateParams.ncStatus === 'WCL' && NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData === 'T',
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
                dataField: 'dateCompletedBy',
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
                var component = e.component, prevClickTime = component.lastClickTime;
                component.lastClickTime = new Date();
                var data = e.key;
                NcTaskPlanController.prototype.dispositionCode = data.disposition;
                NcTaskPlanController.prototype.dispositionCauseDescription = data.disLongDesc;
                NcTaskPlanController.prototype.ResultsReadOnly = data.taskComplete === 'T' || data.inspectComplete === 'T';
                NcTaskPlanController.prototype.nctaskplanservice.getMemoText(data.taskPlanMtsn).then(data=>{
                    NcTaskPlanController.prototype.memoText = data.text;
                    });
                if (prevClickTime && (component.lastClickTime - prevClickTime < 300)) {
                    //Double click code
                    console.log('double click');
                }
                else {
                    //Single click code
                    console.log('single click');
                }
            }
        };
        return result;
    }

    onCellClick(clickedCell){
        if(NcTaskPlanController.prototype.$stateParams.ncStatus === 'WCL' && NcTaskPlanController.prototype.$stateParams.allowEditKeyTaskData === 'T' ){
            return;
        }
        let column = clickedCell.column;
        let dataField = column.dataField;
        let data = clickedCell.data;

        $log.info('clickedCell.. dataField ',dataField,' data ',angular.toJson(data));

        if (angular.equals(dataField,'inspectionComplete')){
            if(data.TaskPlanType === 'I' || data.TaskPlanType === 'B'){
                let value = clickedCell.data.inspectionComplete;
                clickedCell.data.inspectionComplete = !value;
            
                if(value) {
                    clickedCell.data.dateInspected = new Date();
                }else{
                    clickedCell.data.dateInspected = '';
                }
            }
        }else if (angular.equals(dataField,'taskComplete')) {
            if(data.TaskPlanType === 'T' || data.TaskPlanType === 'B'){
                $log.info("row click for task complete");
            }
        }else{
            $log.info('Not processing cellclick for dataField: ',dataField);
        }

    }
    getNCTaskPlan(){
        this.nctaskplanservice.getNonconformanceTask().then(data=> {
        this.gridDataSourceConfiguration = data.taskPlanData;
        this.ncGridConfiguration = this.gridConfiguration;
        });
    }
}

export default NcTaskPlanController;
