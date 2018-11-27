// LINT_TAG 313DE98B1CE1A8A3502F6780698A9CC553B35C61BA6B7CA6000CE1E395C12BEC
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