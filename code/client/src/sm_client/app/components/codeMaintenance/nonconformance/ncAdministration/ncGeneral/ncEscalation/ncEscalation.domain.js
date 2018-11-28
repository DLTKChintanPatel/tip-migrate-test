// LINT_TAG 151516F60A0D4A579A652F285F768C9AAD3320D5494E91574C7954A2D96B3BED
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