'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SurveyApprovalController extends CodeMaintenanceController {
    constructor(surveyApprovalService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, $compile) {
        super('surveyApproval', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);

        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = 'gridContainer';
        this.surveyApprovalService = surveyApprovalService;
        this.gridInstance = null;
        this.$scope = $scope;
        this.$compile = $compile;
        this.gridConfig = this.getGridConfig();     //Load default config from Grid Component

        this.insertRowData = null;

        /*Based on menu item access set following flag*/
        if(!this.userData.menuAccessMap.SRfrmGApprClass467){
            this.gridCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Approval Codes";
            this.$state.go('error', { data: this.warningMessage });
        }
        else if(this.userData.menuAccessMap.SRfrmGApprClass467.accessType == "E"){
            this.gridCanEdit = true;
        } else if(this.userData.menuAccessMap.SRfrmGApprClass467.accessType == "V"){
            this.gridCanEdit = false;
        }

        this.loadSurveyApprovalClassList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.surveyApprovalService.getSurveyApprovalGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            if (e.parentType == 'dataRow' && e.dataField == 'appDescription') {
                e.editorOptions.maxLength = 30;
            }
            if (e.parentType == 'dataRow' && e.dataField == 'appClass') {
                e.editorOptions.maxLength = 10;
                e.editorElement.addClass("uppercase"); 
            }
            
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            e.component.columnOption("appClass", "allowEditing", false);
            if(e.data.businessUnit != this.userData.businessUnit){
                this.warningMessage = 'You are not authorized to edit this Survey Aprroval class code.';
                angular.element('#warningMess').modal('show');
                e.cancel = true; 
            }
        }
        gridConfig['onRowUpdated'] = (e) => {
            this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            if(e.data.businessUnit != this.userData.businessUnit){
                e.cancel = true; 
                this.warningMessage = 'You are not authorized to delete this Survey Approval class code.';
                angular.element('#warningMess').modal('show');
            }else{
                let defer = $.Deferred();
                this.deleteRow(e.data, defer);
                e.cancel = defer.promise();
            }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("appClass", "allowEditing", true);
            e.component.columnOption("appDescription", "allowEditing", true);
        }
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            if(e.newData.appDescription == ""){
                this.warningMessage = 'Description cannot be left blank.';
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;    
            }   
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.appClass || e.data.appClass === "" && e.data.appClass !== ""){
                e.data.appClass = angular.uppercase(e.data.appClass);
            }
            if (e.data.appDescription || e.data.appDescription === "" && e.data.appDescription !== ""){
                e.data.appDescription = angular.uppercase(e.data.appDescription);
            }
            if(e.data.appClass && e.data.appDescription){
                let defer = $.Deferred();
                this.insertRowData = e;
                this.insertRow(e.data, defer, e);
                e.cancel = defer.promise();
            }else{
                if(!e.data.appClass){
                    this.warningMessage = 'Survey Approval Class code cannot be left blank.';
                }else{
                    this.warningMessage = 'Description cannot be left blank.';
                }
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;
            }
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            var dataGrid = getGridInstance(this.gridContainer);
            var selectedRows = dataGrid.getSelectedRowsData();
            let selectedRow = selectedRows[0];
            let selectedRowIndex = this.surveyApprovalClassListGridData.indexOf(selectedRow);
            if(selectedRowIndex != -1){
                this.surveyApprovalClassListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
                this.surveyApprovalClassListGridData.splice(this.surveyApprovalClassListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            }
        }

        return gridConfig;   
    }

    loadSurveyApprovalClassList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit,
            allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.surveyApprovalService.getSurveyApprovalClass(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.surveyApprovalClassListGridData = data.gAppClass;
        });
    }

    saveRow(row){
        let params = {
            code : row.appClass,
            description : row.appDescription,
            isDescriptionChanged : true, 
            businessUnit : this.userData.businessUnit
        }
        this.surveyApprovalService.updateSurveyApprovalClass(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {      
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show'); 
                } else {
                    this.loadSurveyApprovalClassList();
                }
        });
    }

    deleteRow(row, defer){
        let params = {
            code : row.appClass,
            description : row.appDescription,
            doDeleteCode : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.surveyApprovalService.deleteSurveyApprovalClass(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {  
                    this.warningMessage = data.message;
                    // angular.element('#warningMess').modal('show');
                    defer.reject(this.warningMessage);  
                }else{
                    defer.resolve();
                }
        });;
    }

    insertRow(row, defer, e){
        let params = {
            code : row.appClass,
            description : row.appDescription,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.surveyApprovalService.createSurveyApprovalClass(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if(data.message == "INACTIVE_SURVEY_APPROVAL_CLASS_ACCESSED"){                        
                        $log.info('inactive class message');
                        angular.element('#confirmMess').modal('show');
                        defer.reject("Attempting to Reactivate");
                        e.cancel=true;                        
                    }
                    else{
                        this.warningMessage = data.message;
                        defer.reject(this.warningMessage);  
                    }
                }else{
                    defer.resolve();
                    this.loadSurveyApprovalClassList();
                }
        });;
    }

    reactivate(){
        $log.info('reactivating Ccode');
        let params = {
            code : this.insertRowData.data.appClass,
            description : this.insertRowData.data.appDescription,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }        
        this.surveyApprovalService.reactivateSurveyApprovalClass(params).then(data =>{            
            this.insertRowData.data.appDescription = data.gAppClass.appDescription;
            this.insertRowData.data.revisedBy = data.gAppClass.revisedBy;
            this.insertRowData.data.dateRevised = data.gAppClass.dateRevised;
            $log.info('Received: ', data);
            this.surveyApprovalClassListGridData.splice(this.surveyApprovalClassListGridData.length-1, 0, this.insertRowData.data);
            getGridInstance(this.gridContainer).refresh();
        });        
    }
    
    refreshPage(){
        $log.info('reactivate cancelled');
        getGridInstance(this.gridContainer).refresh();
    }
   
    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }
}

export default SurveyApprovalController;
