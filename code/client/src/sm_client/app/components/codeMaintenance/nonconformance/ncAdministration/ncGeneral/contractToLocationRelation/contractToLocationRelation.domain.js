// LINT_TAG 17DE842E9E3779D9AD939F37EA866F8D1C6063493EEA3B7A60200758C35C938A
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class contractToLocationRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.contractList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'contractToLocationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new contractToLocationRelationDomain();
    }
}

export default contractToLocationRelationDomain;