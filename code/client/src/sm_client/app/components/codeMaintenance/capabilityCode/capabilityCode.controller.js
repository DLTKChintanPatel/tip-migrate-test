'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class CapabilityCodeController extends CodeMaintenanceController {
    constructor(capabilityCodeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('capabilityCode', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        super.activate();
        this.gridContainer = 'gridContainer';
        this.capabilityCodeService = capabilityCodeService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();

        /*TODO: Based on menu item access set following flag*/
        this.gridCanEdit = true;

        this.loadCapabilityList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.capabilityCodeService.getCapabilityCodeGridColumns();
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
            if (e.parentType == 'dataRow' && e.dataField == 'statusDesc') {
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
            e.component.columnOption("statusCode", "allowEditing", true);
            e.component.columnOption("statusDesc", "allowEditing", true);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("statusCode", "allowEditing", false);
            e.component.columnOption("statusDesc", "allowEditing", false);
        }

        return gridConfig;   
    }

    loadCapabilityList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodeService.getCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.capabilityListGridData = data.capabilityCodes;
        });
    }

    saveRow(row){
        let params = {
            code : row.statusCode,
            description : row.statusDesc,
            isDescriptionChanged : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodeService.updateCapability(params)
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
            code : row.statusCode,
            description : row.statusDesc,
            doDeleteCode : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodeService.deleteCapability(params).then(data => {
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

export default CapabilityCodeController;
