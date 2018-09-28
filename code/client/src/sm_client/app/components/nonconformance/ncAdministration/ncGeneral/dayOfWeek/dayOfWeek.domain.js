// LINT_TAG F2275365BE5DEEF6CA086854F6B6361DA2D465AB9A4B7435F93E070E8A6CDBC5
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