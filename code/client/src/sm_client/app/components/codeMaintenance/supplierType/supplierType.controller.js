'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class SupplierTypeController extends CodeMaintenanceController {
    constructor(supplierTypeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('supplierType', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);


        super.activate();
        this.gridContainer = 'gridContainer';
        this.supplierTypeService = supplierTypeService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();     //Load default config from Grid Component
        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }

        /*TODO: Based on menu item access set following flag*/
        this.gridCanEdit = true;

        this.loadSupplierTypeList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierTypeService.getSupplierTypeGridColumns();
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
            if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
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
            e.component.columnOption("vendorType", "allowEditing", true);
            e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("vendorType", "allowEditing", false);
            e.component.columnOption("vendorTypeDesc", "allowEditing", false);
        }

        return gridConfig;   
    }

    loadSupplierTypeList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierTypeService.getSupplierType(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.supplierTypeListGridData = data.srVendorTypeList;
        });
    }

    saveRow(row){
        let params = {
            code : row.vendorType,
            description : row.vendorTypeDesc,
            isDescriptionChanged : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierTypeService.updateSupplierType(params)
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
            code : row.vendorType,
            description : row.vendorTypeDesc,
            doDeleteCode : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierTypeService.deleteSupplierType(params).then(data => {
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

export default SupplierTypeController;
