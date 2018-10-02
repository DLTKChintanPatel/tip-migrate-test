// LINT_TAG 35F562A85F536F973BE4A3C23485C5BDD515131A62F505B378CB35432E1D3095
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dayOfWeekDomain{
    constructor(){
        AP.set( this, {} );
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dayOfWeekDomain ', AP.get( this ) );
    }

    static factory() {
        return new dayOfWeekDomain();
    }
}

export default dayOfWeekDomain;