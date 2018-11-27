// LINT_TAG E689C40C2AF50428023991A9241ACBF855986299543EF9D4F745910772F17BB3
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