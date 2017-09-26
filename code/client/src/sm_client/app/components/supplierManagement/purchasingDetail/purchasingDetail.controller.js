'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys,gridGetSelectedRowsDataAll , getGridInstance } from '../../grid/grid.controller';

class PurchasingDetailController extends SupplierManagementController{
    constructor(purchasingDetailService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope) {
        super('purchasingDetail', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.purchasingDetailService = purchasingDetailService;   
        this.vari = this.dataService.returnLanguage();  
        
        this.currentShipmentIndex = 0;
        this.purchaseData = this.purchasingDetailService.purchaseData;

        this.gridViewDataGrid = this.purchasingDetailService.gridViewDataGrid;
       
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
          
        if (this.purchaseData.shipments && this.purchaseData.shipments.count > 0){
            this.moveToFirstShipment();
        }
    }

    moveToFirstShipment(){
        this.currentShipmentIndex = 0;
        this.updateShipmentValues(this.purchasingDetailService.shipments[this.currentShipmentIndex]);
    }
    movePrevShipment(){
        if (this.currentShipmentIndex > 0){
            this.currentShipmentIndex--;
            this.updateShipmentValues(this.purchasingDetailService.shipments[this.currentShipmentIndex]);    
        }
    }
    moveNextShipment(){
        if (this.currentShipmentIndex < this.purchasingDetailService.shipments.count -1){
            this.currentShipmentIndex++;
            this.updateShipmentValues(this.purchasingDetailService.shipments[this.currentShipmentIndex]);
        }
    }
    moveToLastShipment(){
        this.currentShipmentIndex = this.purchasingDetailService.shipments.count -1;
        this.updateShipmentValues(this.purchasingDetailService.shipments[this.currentShipmentIndex]);
    }
    updateShipmentValues(values){
        if (values){        
            this.dataService.currentPOLine.shipNumber = values.shipmentNumber;
            this.dataService.currentPOLine.orderQty = values.shipmentQuantity;
            this.dataService.currentPOLine.dateScheduled = values.scheduleDate;
            this.dataService.currentPOLine.dateMRPNeeded = values.dateMrpNeeded;
            this.dataService.currentPOLine.dateOriginallyPromised = values.dateOrigPromised;
        }
    }

    moveToFirst(){
        if (!this.gridViewDataGrid){
            this.gridViewDataGrid = getGridInstance(this.purchasingDetailService.gridViewGridContainer);
        }
      this.gridViewDataGrid.selectRowsByIndexes(0);
        //this.gridViewDataGrid = dataGrid;
    }
    movePrev(){
        var dataGrid = getGridInstance(this.purchasingDetailService.gridViewGridContainer);
        var selectedRows = gridGetSelectedRowsDataAll(this.purchasingDetailService.gridViewGridContainer);

        let selectedRow = selectedRows[0];
        let selectedRowIndex = dataGrid.indexOf(selectedRow);
        if (selectedRowIndex > 0){
            selectedRowIndex = selectedRowIndex -1;
        }
        else{
            selectedRowIndex = 0;
        }
        $log.info('selectedRowIndex', selectedRowIndex);
        dataGrid.selectRowsByIndexes(selectedRowIndex);
    }
    moveNext(){
      //  var dataGrid = getGridInstance(this.purchasingDetailService.gridViewGridContainer);
       // var selectedRows = dataGrid.getSelectedRowsData();
       var selectedRows = gridGetSelectedRowsDataAll(this.purchasingDetailService.gridViewGridContainer);
        let selectedRow = selectedRows[0];
        let selectedRowIndex = this.gridViewDataGrid.indexOf(selectedRow);
        if (selectedRowIndex < 10){
            selectedRowIndex = selectedRowIndex + 1;
        }
        else{
            selectedRowIndex = 0;
        }
        $log.info('selectedRowIndex', selectedRowIndex);
        dataGrid.selectRowsByIndexes(selectedRowIndex);
    }
    moveToLast(){
// TODO Finish
    }

    deletePO(){
// TODO Finish
    }
    savePO(){
// TODO Finish
    }
}

export default PurchasingDetailController;
