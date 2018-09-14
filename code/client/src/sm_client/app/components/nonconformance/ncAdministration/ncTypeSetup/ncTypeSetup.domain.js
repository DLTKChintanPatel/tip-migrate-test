// LINT_TAG 2A6C12DA3912ED986E708738985E2BD46E6B878E2DF9FDDECE65F864A167C72F
'use strict';
import $log from 'hlog';
import Enums from '../../../common/enums';

class ncTypeSetupDomain{
    constructor(){
        //any ncType value that needs a watch function is created
        this.ncType = {
            autoAssignTaskplanWcl: 'F'
        };
        this.originalNcType = {};
        this.editedNcType = {};
        this.ncTypeHist = {};
        this.edited = false;
        this.setDefaults();
    }

    setDefaults(){
        if(this.ncType.typeSrClass == null){
            this.ncType.typeSrClass = 'P';
        }
        if(this.ncType.prevCloseNotCheckedIn == null){
            this.ncType.prevCloseNotCheckedIn = 'N';
        }
        if(this.ncType.allowMultipleWorkOrders == null){
            this.ncType.allowMultipleWorkOrders = 'F';
        }
        if(this.ncType.allowMultipleReceivers == null){
            this.ncType.allowMultipleReceivers = 'F';
        }
        if(this.ncType.reqAssignBeforeComplete == null){
            this.ncType.reqAssignBeforeComplete = 'N';
        }
        if(this.ncType.mustEnterTaskResults == null){
            this.ncType.mustEnterTaskResults = 'N';
        }
        if(this.ncType.reqAssignBeforeComplete == null){
            this.ncType.reqAssignBeforeComplete = 'N';
        }
        if(this.ncType.notifyAuthorWhenCls == null){
            this.ncType.notifyAuthorWhenCls = 'N';
        }
        if(this.ncType.invokeTraceControl == null){
            this.ncType.invokeTraceControl = 'N';
        }
        if(this.ncType.requireScrapCaAtStatus == null){
            this.ncType.requireScrapCaAtStatus = 'NEW';
        }
        if(this.ncType.autoAllocateSnAtWcl == null){
            this.ncType.autoAllocateSnAtWcl = 'T';
        }
        if(this.ncType.splitNcWithTaskPlan == null){
            this.ncType.splitNcWithTaskPlan = 'A';
        }
    }
    
    resetNcType(){
        if(this.originalNcType.typeCode != null){
            this.ncType = this.originalNcType;
        }else{
            this.ncType = {
                autoAssignTaskplanWcl: 'F'
            };
            this.setDefaults();
        }
        this.editedNcType = {};
    }
    //used to set message on save
    setEditedNcType(param, value){
        this.editedNcType[param] = value;
        this.edited = true;
    }

    setNcTypeAndEditedType(param, value){
        this.ncType[param] = value;
        this.setEditedNcType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit(){
        if(this.ncType.autoAssignTaskplanWcl == 'F' && this.ncType.assignAuthorAfterTaskplan == 'T'){
            this.setNcTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }
        
    
    static factory() {
        return new ncTypeSetupDomain();
    }
}

export default ncTypeSetupDomain;