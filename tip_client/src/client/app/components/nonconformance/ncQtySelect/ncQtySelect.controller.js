'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
const REST = new WeakMap();

class NcQtySelectController extends NonConformanceController {
    constructor(dataService, $state, $stateParams, $q, ncdomain, $scope) {
        super('ncQtySelect', dataService, $state, $q, $scope);
        
        REST.set(this, dataService);
        this.dataService = dataService;
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        // console.log(this.vari[0]); 
        //If this is called from IP's criteria select for generating an NC, pass along the create data from IP.
        this.entryStateParams = $stateParams;
        this.nonconformanceListDto = $stateParams.nonconformanceListDto;
        this.ipStateData = $stateParams.ipStateData;
        this.processMode = this.ipStateData ? this.ipStateData.processMode : ""; // bk 6/10/2016 ID#32845
        this.fromIP = $stateParams.ipStateData != null;
        this.fromState = $stateParams.fromState;
        
        //mwi 6/7/2016 #31965 - change the Create NC label caption to Update Nc if we are updating an existing nonconformance
        if(this.processMode == "update"){
            document.getElementById('createOrUpdateNc').textContent = "Update Nc";
        }
        
        this.errorMessage = "";
        let user = super.getUser().getUserData();
        this.lotQty = 0;
        this.inspectionQty = 0;
        this.ncQty = 0;
        if (this.nonconformanceListDto && this.nonconformanceListDto.lotQty) {
            $log.info("using Lot Qty from IP record.");
            this.lotQty = this.nonconformanceListDto.lotQty;     
            if (this.nonconformanceListDto.ncQty) {
                $log.info("using NC Qty from IP record.");
                this.ncQty = this.nonconformanceListDto.ncQty;
            }       
        } else {
            if (user.lotQty){
                $log.info("using Lot Qty from postmessage");
                this.lotQty = user.lotQty;
            }
        }
            
        if (this.lotQty == 1){
            $log.info("Lot Qty = 1 so skipping the quantity select screen.");
            this.ncQty = 1;
        } else {
            if (!this.ipStateData) {  //nonconformanceListDto won't have lotQty or ncQty if not generating from IP.
                if (user.inspectionQty)    
                    this.inspectionQty = user.inspectionQty;

                if (user.ncQty)
                    this.ncQty = user.ncQty;                
            }
        }
        this.inspectionQty = this.lotQty; //JPC 4/14/16 ID#32326 
        super.activate();
	}

    onClickCancel() {
        $log.info('Cancel Onclick');
        if (this.fromIP) {  //JPC 4/7/16 ID#31949 go back to ip detail.
            this.$state.go('app.ipinspection.ipinspectiondetail', { data: this.ipStateData.ipDetailEntryStateParameters });
        } else if (this.fromState) {
            this.navigateBackTo(this.fromState, {ncsn: 0});
        } else {
            this.navigateToList();
        }
    }
    onClickCreateNc() {
        $log.info('Create NC Onclick');
        this.errorMessage = "";
        if (this.inspectionQty < 1) {
            this.errorMessage = this.errorMessage.concat("Inspection Quantity must be greater than zero. \n");
        }
        if (this.ncQty < 1) {
            this.errorMessage = this.errorMessage.concat("Nonconforming Quantity must be greater than zero. \n");            
        }
        if (this.inspectionQty > this.lotQty) {
            this.errorMessage = this.errorMessage.concat("Inspection Quantity must be less than or equal to the Lot Quantity.");
        }
        if (this.ncQty > this.lotQty) {
            this.errorMessage = this.errorMessage.concat("Nonconforming Quantity must be less than or equal to the Lot Quantity.");            
        }
        if (this.errorMessage === ""){
            if (this.nonconformanceListDto) {
                this.nonconformanceListDto.inspectionQty = this.inspectionQty;
                this.nonconformanceListDto.ncQty = this.ncQty;          
            } else {
                this.nonconformanceListDto = {
                    lotQty: this.lotQty,
                    inspectionQty: this.inspectionQty,
                    ncQty: this.ncQty
                };
            }  
            //mwi 6/6/2106 #31965 - added check for allCriteriaProcessed - we only want to run this code if we have populated all the criteria in the inspection
            if (this.fromIP && this.canCompleteIP() && this.ipStateData.allCriteriaProcessed) {  //JPC 4/7/16 ID#31949 
                this.completeIP();
            }  
            //mwi 6/7/2016 #31965 - call updateNC to update an existing Nc if we are in update mode
            if(this.processMode == "update"){
                super.updateNC(this.nonconformanceListDto.defects, this.nonconformanceListDto.traceableElements, this.nonconformanceListDto, this.ipStateData.ncStatus, this.ipStateData.ncNumber, this.ipStateData.businessUnit, this.dataService.getUser().getLoginId(), this.ipStateData.ipsn, this.ipStateData);    
            } else{       
                this.navigateToCreate(null, this.nonconformanceListDto, null, this.ipStateData, this.fromState);
            }
        } else {
            angular.element('#errorMess').modal('show');        
        }
    }    
    clickHideError() {
        angular.element('#errorMess').modal('hide');        
    }
    canCompleteIP() {  //JPC 4/7/16 ID#31949
        return this.ipStateData.allCriteriaUsed;        
    }
    completeIP() {  //JPC 4/7/16 ID#31949
        this.ipStateData.saveInspectionRowRequestDTO.qtyAccepted = this.lotQty - this.ncQty;  //JPC 4/13/16 ID#32326 set IP qtys
        this.ipStateData.saveInspectionRowRequestDTO.qtyMrb = this.ncQty;  //JPC 4/13/16 ID#32326
        this.ipStateData.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;  
        this.ipStateData.saveInspectionRowRequestDTO.isSaving = true;                   
        this.ipStateData.saveInspectionRowRequestDTO.isCompleting = true;
        this.dataService.saveInspection(this.ipStateData.saveInspectionRowRequestDTO, true);  //Don't wait for this to finish.            
    }
}

export default NcQtySelectController;
