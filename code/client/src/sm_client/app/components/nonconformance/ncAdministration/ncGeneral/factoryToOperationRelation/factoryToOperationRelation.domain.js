// LINT_TAG 7AC8886720FB6C4F57C939D9CCDC61EF644E70B5287BFFEBE5DE357ED34BDF63
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToOperationRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.factoryList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'factoryToOperationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToOperationRelationDomain();
    }
}

export default factoryToOperationRelationDomain;