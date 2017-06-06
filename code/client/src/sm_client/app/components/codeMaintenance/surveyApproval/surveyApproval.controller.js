'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class SurveyApprovalController extends CodeMaintenanceController {
    constructor(surveyApprovalService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('surveyApproval', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);

        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = 'gridContainer';
        this.surveyApprovalService = surveyApprovalService;
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();     //Load default config from Grid Component
        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }

        /*TODO: Based on menu item access set following flag*/
        this.gridCanEdit = true;

        this.loadSurveyApprovalClassList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.surveyApprovalService.getSurveyApprovalGridColumns();
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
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
                e.editorOptions.maxLength = 50;
            }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
        }
        gridConfig['onRowUpdated'] = (e) => {
            this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            let defer = $.Deferred();
            this.deleteRow(e.data, defer);
            e.cancel = defer.promise();
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("appClass", "allowEditing", true);
            e.component.columnOption("appDescription", "allowEditing", true);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("appClass", "allowEditing", false);
            e.component.columnOption("appDescription", "allowEditing", false);
        }

        return gridConfig;   
    }

    loadSurveyApprovalClassList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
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
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.surveyApprovalService.updateSurveyApprovalClass(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {      
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show'); 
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
   
}

export default SurveyApprovalController;
