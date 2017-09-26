'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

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
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
          
        if (this.purchaseData.shipments && this.purchaseData.shipments.count > 0){
            this.moveToFirstShipment();
        }
    }

    anyShipments(){
        return (this.purchasingDetailService.shipments 
            && this.purchasingDetailService.shipments.count > 0)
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
        // TODO Finish
    }
    movePrev(){
// TODO Finish
    }
    moveNext(){
// TODO Finish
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
