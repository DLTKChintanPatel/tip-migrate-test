// LINT_TAG 7AA09F2BCC8E597CEE47F96FE670A43319D3F43225A2948A3E5BBA35A0FAAFBB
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