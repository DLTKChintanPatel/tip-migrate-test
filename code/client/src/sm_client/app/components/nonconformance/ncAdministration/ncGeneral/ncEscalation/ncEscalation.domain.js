// LINT_TAG 127102C929BF9CD940FF4804CF7FD1A9D2EFDE828FF9BB36E4AA269CCBB8678A
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class ncEscalationDomain{
    constructor(){
        AP.set( this, {} );
        this.EscalationList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'ncEscalationDomain ', AP.get( this ) );
    }

    static factory() {
        return new ncEscalationDomain();
    }
}

export default ncEscalationDomain;