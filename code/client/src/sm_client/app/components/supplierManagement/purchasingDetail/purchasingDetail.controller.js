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
        
        this.pdService.shipFirst = false;
        this.pdService.shipPrev = false;
        this.pdService.shipNext = false;
        this.pdService.shipLast = false;
        if ( this.pdService.currentPOLine.shipments ) {
            this.moveToFirstShipment();           
        }
    }

    moveToFirstShipment(){
        this.pdService.shipIndex = 0;
        this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
        this.pdService.shipFirst = false;
        this.pdService.shipPrev = false;
        if (this.pdService.shipLastIdx > 0) {
            this.pdService.shipNext = true;
            this.pdService.shipLast = true;
        } else {
            this.pdService.shipNext = false;
            this.pdService.shipLast = false;
        }
    }
    movePrevShipment(){
        if (this.pdService.shipIndex > 0){
            this.pdService.shipIndex--;
            this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
        }
        if ( this.pdService.shipIndex == 0 ) {
            this.pdService.shipFirst = false;
            this.pdService.shipPrev = false;
        } else {
            this.pdService.shipFirst = true;
            this.pdService.shipPrev = true;
        }
        if ( this.pdService.shipIndex == this.pdService.shipLastIdx ) {
            this.pdService.shipNext = false;
            this.pdService.shipLast = false;
        } else {
            this.pdService.shipNext = true;
            this.pdService.shipLast = true;
        }
        
    }
    moveNextShipment(){
        if (this.pdService.shipIndex < this.pdService.shipLastIdx ){
            this.pdService.shipIndex++;
            this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
        }
        if ( this.pdService.shipIndex == 0 ) {
            this.pdService.shipFirst = false;
            this.pdService.shipPrev = false;
        } else {
            this.pdService.shipFirst = true;
            this.pdService.shipPrev = true;
        }
        if ( this.pdService.shipIndex == this.pdService.shipLastIdx ) {
            this.pdService.shipNext = false;
            this.pdService.shipLast = false;
        } else {
            this.pdService.shipNext = true;
            this.pdService.shipLast = true;
        }
    }
    moveToLastShipment(){
        this.pdService.shipIndex = this.pdService.shipLastIdx;
        this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
        this.pdService.shipNext = false;
        this.pdService.shipLast = false;
        if ( this.pdService.shipIndex == 0 ) {
            this.pdService.shipFirst = false;
            this.pdService.shipPrev = false;
        } else {
            this.pdService.shipFirst = true;
            this.pdService.shipPrev = true;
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
        var params = this.pdService.getParamBase();
        params.purchasingDetailRecord.poNumber = 
        params.purchasingDetailRecord.poLine = 
        params.purchasingDetailRecord.releaseNumber = 
        params.purchasingDetailRecord.businessUnit = 
        params.purchasingDetailRecord.routeCode = 
        params.purchasingDetailRecord.inspRequired = 
        params.purchasingDetailRecord.poLineStatus = 
        params.purchasingDetailRecord.hostOrganization = 
        params.purchasingDetailRecord.revision = 
        params.activateOutboundPoRouting =
        params.newRouteCode = 
        params.newInspRequired = 
        params.purchaseNotesMtsn = 
        params.purchaseNotes = 
        params.purchaseNotesChanged = 
        this.pdService.updatePD(params);
    }
}

export default PurchasingDetailController;
