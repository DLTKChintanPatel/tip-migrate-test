// LINT_TAG 90818BFC98C1A32111DA66C0604785C2AC36D7373D867B0DA91FA0536E8A7AFD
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