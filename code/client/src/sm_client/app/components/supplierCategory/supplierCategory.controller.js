'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../grid/grid.controller';

class SupplierCategoryController extends ComponentController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope) {
        super("supplierCategory", dataService, $state, $q, $scope);

        $log.info('Suppier category Constructor for[', name, ']');
        super.activate();
        this.gridContainer = 'gridContainer';
        this.supplierCategoryService = supplierCategoryService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.ncGridConfig = this.ncGetGridConfig();
        this.listGridConfig = this.listGetGridConfig();
        this.gridCanEdit = true;
        this.loadNCDispositionScaleFactorsGrid();
        this.loadListGrid();
        
        this.commentAttachSettings = {
            isViewOnly: false,
            moduleType: "AM",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
	}

    ncGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierCategoryService.getDispositionScaleFactorsGridColumns();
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
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        gridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.gridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return gridConfig;   
    }

    listGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierCategoryService.getListGridColumns();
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
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        gridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.gridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return gridConfig;   
    }

    loadNCDispositionScaleFactorsGrid(){
        this.ncDispositionScaleFactorsData = []
    }

    loadListGrid(){
        this.listData = [];
    }
}

export default SupplierCategoryController;