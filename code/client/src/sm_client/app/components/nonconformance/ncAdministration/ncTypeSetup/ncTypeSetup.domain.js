'use strict';
import $log from 'hlog';
import Enums from '../../../common/enums';

class ncTypeSetupDomain{
    constructor(){
        this.ncType = {};
        this.editedNcType = {};
        this.ncTypeHist = {};
        this.edited = false;
    }
    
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