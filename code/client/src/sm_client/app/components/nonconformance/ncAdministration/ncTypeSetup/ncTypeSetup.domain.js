'use strict';
import $log from 'hlog';
import Enums from '../../../common/enums';

class ncTypeSetupDomain{
    constructor(){
        this.ncType = {};
        this.ncTypeHist = {};
    }
    
    static factory() {
        return new ncTypeSetupDomain();
    }
}

export default ncTypeSetupDomain;