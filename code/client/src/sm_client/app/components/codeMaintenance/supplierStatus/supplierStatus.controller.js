'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class SupplierStatusController extends CodeMaintenanceController {
    constructor(supplierStatusService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('supplierStatus', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);

        super.activate();
        this.gridContainer = 'gridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.supplierStatusService = supplierStatusService;
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();      //Load default config from Grid Component
        // if(this.dataService.getUser().getUserData().isAdmin == true){
        //     $(".tipitem .margin-betn-divs").removeAttr("ui-sortable");
        //     $("tipadminuidrawer").removeAttr("ui-sortable");
        // }

        /*Based on menu item access set following flag*/
        if(this.userData.menuAccessMap.frmSrPCodeStatus.accessType == "E"){
            this.gridCanEdit = true;
        } else if(this.userData.menuAccessMap.frmSrPCodeStatus.accessType == "V"){
            this.gridCanEdit = false;
        } else if(this.userData.menuAccessMap.frmSrPCodeStatus.accessType == "N"){
            this.gridCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Status Codes";
            this.$state.go('error', { data: this.warningMessage });            
        }

        this.loadSupplierStatusList();
    }

     getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierStatusService.getSupplierStatusGridColumns();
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
            e.component.columnOption("supplierStatus", "allowEditing", true);
            e.component.columnOption("statusDesc", "allowEditing", true);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("supplierStatus", "allowEditing", false);
            e.component.columnOption("statusDesc", "allowEditing", false);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            var dataGrid = getGridInstance(this.gridContainer);
            var selectedRows = dataGrid.getSelectedRowsData();
            let selectedRow = selectedRows[0];
            let selectedRowIndex = this.supplierStatusListGridData.indexOf(selectedRow);
            if(selectedRowIndex != -1){
                this.supplierStatusListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
                this.supplierStatusListGridData.splice(this.supplierStatusListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            }
        }
        return gridConfig;   
    }

    loadSupplierStatusList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierStatusService.getSupplierStatusList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.supplierStatusListGridData = data.supplierStatusCodes;
        });
    }

    saveRow(row){
        let params = {
            supplierStatus : row.supplierStatus,
            statusDesc : row.statusDesc,
            isDescriptionUpdating : true, 
            isAppliesToSupplierUpdating:true,
            isAppliesToPartUpdating: true,
            isAppliesToCommodityUpdating: true,
            appliesToPart: row.appliesToPart,
            appliesToSupplier: row.appliesToSupplier,
            appliesToCommodity: row.appliesToCommodity,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierStatusService.updateSupplierStatus(params)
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
            supplierStatus : row.supplierStatus,
            statusDesc : row.statusDesc,
            isCodeDeleting : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierStatusService.deleteSupplierStatus(params).then(data => {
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

    insertRow(row, defer){
        let params = {
            statusCode : row.statusCode,
            supplierStatus: row.supplierStatus,
            statusDesc : row.statusDesc,
            appliesToSupplier : row.appliesToSupplier,
            appliesToPart : row.appliesToPart,
            appliesToCommodity : row.appliesToCommodity,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.supplierStatusService.createSupplierStatus(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {  
                    this.warningMessage = data.message;
                    defer.reject(this.warningMessage);  
                }else{
                    defer.resolve();
                }
        });;
    }
   
}

export default SupplierStatusController;
