'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcQtySelectController extends NonConformanceController {
    constructor(dataService, $state, $stateParams, $q, domain, $scope) {
        super('ncQtySelect', dataService, $state, $q, domain, $scope);
        
        //If this is called from IP's criteria select for generating an NC, pass along the create data from IP.
        this.nonconformanceListDto = $stateParams.nonconformanceListDto;
        this.ipStateData = $stateParams.ipStateData;
        this.fromIP = $stateParams.ipStateData != null;
        
        this.errorMessage = "";
        let user = super.getUser().getUserData();
        this.lotQty = 0;
        this.inspectionQty = 0;
        this.ncQty = 0;
        if (this.nonconformanceListDto && this.nonconformanceListDto.lotQty) {
            $log.info("using Lot Qty from IP record.");
            this.lotQty = this.nonconformanceListDto.lotQty;            
        } else {
            if (user.lotQty){
                $log.info("using Lot Qty from postmessage");
                this.lotQty = user.lotQty;
            }
        }
            
        if (this.lotQty == 1){
            $log.info("Lot Qty = 1 so skipping the quantity select screen.");
            this.inspectionQty = 1;
            this.ncQty = 1;
            this.onClickCreateNc();                        
        } else {
            if (!this.ipStateData) {
                if (user.inspectionQty)    
                    this.inspectionQty = user.inspectionQty;

                if (user.ncQty)
                    this.ncQty = user.ncQty;                
            }
        }
        super.activate();
	}

    onClickCancel() {
        $log.info('Cancel Onclick');
        this.navigateToList();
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
            this.navigateToCreate(null, this.nonconformanceListDto, null, this.ipStateData);
        } else {
            angular.element('#errorMess').modal('show');        
        }
    }    
    clickHideError() {
        angular.element('#errorMess').modal('hide');        
    }

}

export default NcQtySelectController;
