'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupActivationGeneralController extends ncTypeSetupController {
    constructor(ncTypeSetupActivationGeneralService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupActivationGeneral', dataService, nctypesetupdomain, ncTypeSetupActivationGeneralService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupActivationGeneralService = ncTypeSetupActivationGeneralService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.prcOptions = ['P','R','C'];
        this.nmpOptions = ['N','M','P'];
        this.setDefaults();
        
    }

    setDefaults(){
        if(this.domain.ncType.typeSrClass == null){
            this.domain.ncType.typeSrClass = 'P';
        }
        if(this.domain.ncType.prevCloseNotCheckedIn == null){
            this.domain.ncType.prevCloseNotCheckedIn = 'N';
        }
        if(this.domain.ncType.allowMultipleWorkOrders == null){
            this.domain.ncType.allowMultipleWorkOrders = 'F';
        }
        if(this.domain.ncType.allowMultipleReceivers == null){
            this.domain.ncType.allowMultipleReceivers = 'F';
        }
        if(this.domain.ncType.reqAssignBeforeComplete == null){
            this.domain.ncType.reqAssignBeforeComplete = 'N';
        }
        if(this.domain.ncType.mustEnterTaskResults == null){
            this.domain.ncType.mustEnterTaskResults = 'N';
        }
        if(this.domain.ncType.reqAssignBeforeComplete == null){
            this.domain.ncType.reqAssignBeforeComplete = 'N';
        }
        if(this.domain.ncType.notifyAuthorWhenCls == null){
            this.domain.ncType.notifyAuthorWhenCls = 'N';
        }
    }

    allowMultipleWorkOrdersEdit(val){
        this.domain.setEditedNcType('allowMultipleWorkOrders', val);
        if(val == 'T'){ //set receiver checkboxes to false
            this.domain.setNcTypeAndEditedType('allowMultipleReceivers', 'F');
            this.domain.setNcTypeAndEditedType('activateMultiRecTraceInt', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateRiSnTrace', 'F');
        }else{ //set work order checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('activateMultiWoSnInt', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateWoSn', 'F');
        }
    }

    allowMultipleReceiversEdit(val){
        this.domain.setEditedNcType('allowMultipleReceivers', val);
        if(val == 'T'){ //set work order checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('allowMultipleWorkOrders', 'F');
            this.domain.setNcTypeAndEditedType('activateMultiWoSnInt', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateWoSn', 'F');
        }else{ //set receiver checkboxes to 'F'
            this.domain.setNcTypeAndEditedType('activateMultiRecTraceInt', 'F');
            this.domain.setNcTypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setNcTypeAndEditedType('autoAllocateRiSnTrace', 'F');
        }
    }

    applyTaskPlanToEntireNcEdit(val){
        this.domain.setEditedType('applyTaskPlanToEntireNc', val);
        if(val == 'T'){
            this.domain.setNcTypeAndEditedType('consolidateTaskPlan', 'F');
        }
    }

    consolidateTaskPlanEdit(val){
        this.domain.setEditedType('consolidateTaskPlan', val);
        if(val == 'T'){
            this.domain.setNcTypeAndEditedType('applyTaskPlanToEntireNc', 'F');
        }
    }

}

export default ncTypeSetupActivationGeneralController;