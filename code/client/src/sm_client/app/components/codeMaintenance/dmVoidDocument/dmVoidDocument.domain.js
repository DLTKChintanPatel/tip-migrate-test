// LINT_TAG F8DC5502D78421FA71D91B2E997C5B1191CE0C27A958F69966F08EDD57EC0468
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmVoidDocumentDomain{
    constructor(){
        AP.set( this, {} );
        this.VoidDocumentList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dmVoidDocumentDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmVoidDocumentDomain();
    }
}

export default dmVoidDocumentDomain;