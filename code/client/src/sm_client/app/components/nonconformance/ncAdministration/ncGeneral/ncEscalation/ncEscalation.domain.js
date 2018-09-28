// LINT_TAG C34A300A1B2CE54DC2EDA978672D641A6A8E7B1831AFD6EB3F6EF27CBA57868C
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