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
        this.pdService = purchasingDetailService;   
        this.vari = this.dataService.returnLanguage();  
        
        this.currentShipmentIndex = 0;
        this.purchaseData = this.pdService.purchaseData;

        this.gridViewDataGrid = this.pdService.gridViewDataGrid;
       
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
          
        if (this.purchaseData.shipments && this.purchaseData.shipments.length > 0){
            this.moveToFirstShipment();
        }
    }

    moveToFirstShipment(){
        this.currentShipmentIndex = 0;
        this.updateShipmentValues(this.pdService.shipments[this.currentShipmentIndex]);
    }
    movePrevShipment(){
        if (this.currentShipmentIndex > 0){
            this.currentShipmentIndex--;
            this.updateShipmentValues(this.pdService.shipments[this.currentShipmentIndex]);    
        }
    }
    moveNextShipment(){
        if (this.currentShipmentIndex < this.pdService.shipments.count -1){
            this.currentShipmentIndex++;
            this.updateShipmentValues(this.pdService.shipments[this.currentShipmentIndex]);
        }
    }
    moveToLastShipment(){
        this.currentShipmentIndex = this.pdService.shipments.count -1;
        this.updateShipmentValues(this.pdService.shipments[this.currentShipmentIndex]);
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

    selectPOLine(rowData){
        this.pdService.purchaseData.poNumber = rowData.poNumber; 
        this.pdService.purchaseData.releaseNumber = rowData.releaseNumber;
        this.pdService.purchaseData.poLineNumber = rowData.poLine;
        this.pdService.purchaseData.shipmentNumber = rowData.shipmentNumber;
        this.pdService.purchaseData.businessUnit = rowData.businessUnit;

        this.pdService.getPurchaseLineData(rowData);
    }
    moveToFirst(){
        this.pdService.opLineIndex = 0;
        this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]); 
    }
    movePrev(){
        if (this.pdService.opLineIndex > 0){
            this.pdService.opLineIndex--;            
        }
        this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);                
    }
    moveNext(){
        if (this.pdService.opLineIndex < this.pdService.sortedFilteredGpoLineList.length-1){
            this.pdService.opLineIndex++;            
        }
        this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);        
    }
    moveToLast(){
        this.pdService.opLineIndex = this.pdService.sortedFilteredGpoLineList.length-1;
        this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]); 
    }

    deletePO(){
// TODO Finish
    }
    savePO(){
// TODO Finish
    }
}

export default PurchasingDetailController;
