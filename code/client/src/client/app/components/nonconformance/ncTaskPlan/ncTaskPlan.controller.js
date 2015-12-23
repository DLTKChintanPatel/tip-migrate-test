'use strict';
import $log from 'hlog';

class NcTaskPlanController {
    constructor($log, NCTaskPlanService, $stateParams, $state) {
        this.name = 'ncTaskPlan';
        this.$log = $log;
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.ncStatus = this.$stateParams.ncStatus;
        this.ncNumber = this.$stateParams.ncNumber;
        this.skillLevels = null;
        this.dispositionCauseDescription = 'Rework to Description'; 
        this.resultsReadOnly = true;
        this.ncTaskPlanService = NCTaskPlanService; 
        
        this.getNCTaskPlan();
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
                dataField: 'taskCompleteBool',
                caption: 'Task Complete',
                allowEditing: false,
                cssClass: (this.$stateParams.ncStatus === 'WCL' && this.$stateParams.allowEditKeyTaskData === 'T') ? '' : 'readonly',
                width: 65,
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'inspectCompleteBool',
                caption: 'Inspection Complete',
                allowEditing: false,
                cssClass: (this.$stateParams.ncStatus === 'WCL' && this.$stateParams.allowEditKeyTaskData === 'T') ? '' : 'readonly',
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
            onSelectionChanged: function(e){
                //If navigating from one selection to another, send modifications from previously selected row to the database.
                if(e.currentDeselectedRowKeys.length > 0){
                    this.vm.setNCTaskPlan(e.currentDeselectedRowKeys[0]);
                }
            },
            wordWrapEnabled: true,
            onCellClick: this.onCellClick,
            onRowClick: function (e) {
                //Dealing with bug where editing a cell on cell click will cause e.key == null.
                var data = e.key;
                this.vm.dispositionCode = data.disposition;
                this.vm.dispositionCauseDescription = data.disLongDesc;
                this.vm.resultsReadOnly = data.taskCompleteBool === true || data.inspectCompleteBool === true;
                this.vm.ncTaskPlanService.getMemoText({businessUnit:'DEM', masterBusinessUnit:'MBU', mtsn:5693, moduleType: 'NC', rStatus: 'A'}).then(data=>{
                    this.vm.memoText = data.text;
                    });
            }
        };
        return result;
    }

    onCellClick(clickedCell){
        //Set the selected row to the row of the clicked cell. Not doing this automatically for some reason.
        $('#gridContainer').dxDataGrid('instance').selectRowsByIndexes(clickedCell.row.dataIndex);
        
        //checking if the checkboxes are editable. Setting this in grid configuration was causing checkboxes to be modified when they shouldn't be.
        if(this.vm.$stateParams.ncStatus !== 'WCL' || this.vm.$stateParams.allowEditKeyTaskData !== 'T' ){
            return;
        }
        let column = clickedCell.column;
        let dataField = column.dataField;
        let data = clickedCell.data;

        $log.info('clickedCell.. dataField ',dataField,' data ',angular.toJson(data));
        
        /************************************************************************
         Checking multiple conditions before allowing checkboxes to be toggled.
         ************************************************************************/
        if (angular.equals(dataField,'inspectCompleteBool')){
            if(data.taskPlanType === 'I' || data.taskPlanType === 'B'){
                
                if(data.skillLevel == null || this.vm.skillLevels.indexOf(data.skillLevel) != -1){
                    clickedCell.data.inspectCompleteBool = !clickedCell.data.inspectCompleteBool;
                    
                    if(clickedCell.data.inspectCompleteBool) {
                        clickedCell.data.dateInspected = new Date();
                        clickedCell.data.inspectedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                    }
                    else{
                        clickedCell.data.dateInspected = '';
                        clickedCell.data.inspectedBy = '';
                    } 
                    //Would make more of a mess to check if original state equals current state, so if this cell is ever modified, update.
                    clickedCell.data.updateDateInspected = true;
                }
                else{
                    window.alert("This " + data.skillLevel + " is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.");
                }
            }
        }
        else if (angular.equals(dataField,'taskCompleteBool')) {
            if(data.taskPlanType === 'T' || data.taskPlanType === 'B'){
                
                if(data.skillLevel == null || this.vm.skillLevels.indexOf(data.skillLevel) != -1){
                    clickedCell.data.taskCompleteBool = !clickedCell.data.taskCompleteBool;
                    if(clickedCell.data.taskCompleteBool) {
                        clickedCell.data.dateCompleted = new Date();
                        
                        clickedCell.data.completedBy = this.vm.$state.$current.locals.globals.userService.loginId;
                    }
                    else{
                        clickedCell.data.dateCompleted = '';
                        clickedCell.data.completedBy = '';
                    }
                    //Would make more of a mess to check if original state equals current state, so if this cell is ever modified, update.
                    clickedCell.data.updateDateCompleted = true;
                }
                else{
                    window.alert("This " + data.skillLevel + " is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.");
                }
            }
        }
        else{
            $log.info('Not processing cellclick for dataField: ',dataField);
        }

    }
    
    getNCTaskPlan(){
        
        this.ncTaskPlanService.getNonconformanceTask().then(data=> {
        this.skillLevels = data.skillLevels;

        for(let i = 0; i < data.taskPlanData.length; i++){
            //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
            data.taskPlanData[i].taskCompleteBool = (data.taskPlanData[i].taskComplete === 'T' ? true : false);
            data.taskPlanData[i].inspectCompleteBool = (data.taskPlanData[i].inspectComplete === 'T' ? true : false);
        }

        this.gridDataSourceConfiguration = data.taskPlanData;
        this.ncGridConfiguration = this.gridConfiguration;
        });
    }
    
    setNCTaskPlan(data){
        
        data.businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        data.updateDateInspected = (data.updateDateInspected) ? true : false;
        data.updateDateCompleted = (data.updateDateCompleted) ? true : false;

        //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
        data.taskComplete = (data.taskCompleteBool === true ? 'T' : 'F');
        data.inspectComplete = (data.inspectCompleteBool === true ? 'T' : 'F');
        
        data.resultsText = (this.memoText == null ? '' : this.memoText);
        data.resultsText = (this.memoText == null ? '' : this.memoText);
        data.resultsText = (this.memoText == null ? '' : this.memoText);
        
        this.ncTaskPlanService.setNonconformanceTask(data).then(data=> {
            return;
       });    
    }
}
export default NcTaskPlanController;
