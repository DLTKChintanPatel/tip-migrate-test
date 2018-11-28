// LINT_TAG 7764D7CE7A58C573D41FDC3C99BE62D907974E005CEFFE1018C2E0D9250AC9F4
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmEscalationDomain{
    constructor(){
        AP.set( this, {} );
        this.EscalationList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dmEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmEscalationDomain();
    }
}

export default dmEscalationDomain;