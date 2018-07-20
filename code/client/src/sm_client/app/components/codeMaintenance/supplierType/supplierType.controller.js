'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SupplierTypeController extends CodeMaintenanceController {
    constructor(supplierTypeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, $compile) {
        super('supplierType', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);


        super.activate();
        this.gridContainer = 'gridContainer';
        this.supplierTypeService = supplierTypeService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.$scope = $scope;
        this.$compile = $compile;
        this.gridConfig = this.getGridConfig();     //Load default config from Grid Component

        this.insertRowData = null; //saves row data for reactivate.

        /*Based on menu item access set following flag*/
        if(!this.userData.menuAccessMap.SRfrmSrVendorType467){
            this.gridCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Type Codes";
            this.$state.go('error', { data: this.warningMessage });
        }
        else if(this.userData.menuAccessMap.SRfrmSrVendorType467.accessType == "E"){
            this.gridCanEdit = true;
        } else if(this.userData.menuAccessMap.SRfrmSrVendorType467.accessType == "V"){
            this.gridCanEdit = false;
        }

        this.loadSupplierTypeList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierTypeService.getSupplierTypeGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
                e.editorOptions.maxLength = 50;
            }
            if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
                e.editorOptions.maxLength = 25;
                e.editorElement.addClass("uppercase"); 
            }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            e.component.columnOption("vendorType", "allowEditing", false);
            if(e.data.businessUnit != this.userData.businessUnit){
                this.warningMessage = 'You are not authorized to edit this Supplier type code.';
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
                this.warningMessage = 'You are not authorized to delete this Supplier type code.';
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
            e.component.columnOption("vendorType", "allowEditing", true);
            e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            if(e.newData.vendorTypeDesc == ""){
                this.warningMessage = 'Description cannot be left blank.';
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;    
            }   
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
                e.data.vendorType = angular.uppercase(e.data.vendorType);
            }
            if (e.data.vendorTypeDesc || e.data.vendorTypeDesc === "" && e.data.vendorTypeDesc !== ""){
                e.data.vendorTypeDesc = angular.uppercase(e.data.vendorTypeDesc);
            }
            if(e.data.vendorType && e.data.vendorTypeDesc){
                let defer = $.Deferred();
                this.insertRowData = e;
                this.insertRow(e.data, defer, e);
                e.cancel = defer.promise();
            }else{
                if(!e.data.vendorType){
                    this.warningMessage = 'Supplier Type code cannot be left blank.';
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
            let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            if(selectedRowIndex != -1){
                this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
                this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            }
        }

        return gridConfig;   
    }

    loadSupplierTypeList(){
        let params = {
            businessUnit : this.userData.businessUnit,
            allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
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
            businessUnit : this.userData.businessUnit
        }
        this.supplierTypeService.updateSupplierType(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {      
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show'); 
                } else {
                    this.loadSupplierTypeList();
                }
        });
    }

    deleteRow(row, defer){
        let params = {
            code : row.vendorType,
            description : row.vendorTypeDesc,
            doDeleteCode : true, 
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

    insertRow(row, defer, e){
        let params = {
            code : row.vendorType,
            description : row.vendorTypeDesc,
            businessUnit : this.userData.businessUnit
        }
        this.supplierTypeService.createSupplierType(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if(data.message == "INACTIVE_SUPPLIER_TYPE_ACCESSED"){                        
                        $log.info('inactive supplier type message');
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
                    this.loadSupplierTypeList();
                }
        });;
    }

    reactivate(){
        $log.info('reactivating Supplier Type');
        let params = {
            code : this.insertRowData.data.vendorType,
            description : this.insertRowData.data.vendorTypeDesc,
            businessUnit : this.userData.businessUnit
        }     
        this.supplierTypeService.reactivateSupplierType(params).then(data =>{            
            this.insertRowData.data.vendorTypeDesc = data.srVendorType.vendorTypeDesc;
            this.insertRowData.data.dateRevised = data.srVendorType.dateRevised;
            this.insertRowData.data.revisedBy = data.srVendorType.revisedBy;
            $log.info('Received: ', data);
            this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 0, this.insertRowData.data);
            getGridInstance(this.gridContainer).refresh();
        });        
    }

    refreshPage(){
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

export default SupplierTypeController;
