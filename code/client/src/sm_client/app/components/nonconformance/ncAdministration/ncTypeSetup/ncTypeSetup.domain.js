'use strict';
import $log from 'hlog';
import Enums from '../../../common/enums';

class ncTypeSetupDomain{
    constructor(){
        this.ncType = {};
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
        
    }
    resetNcType(){
        if(this.originalNcType.typeCode != null){
            this.ncType = this.originalNcType;
        }else{
            this.ncType = {};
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
    
    static factory() {
        return new ncTypeSetupDomain();
    }
}

export default ncTypeSetupDomain;