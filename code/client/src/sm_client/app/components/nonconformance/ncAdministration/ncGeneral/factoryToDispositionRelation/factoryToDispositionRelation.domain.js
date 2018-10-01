// LINT_TAG BA8D9173749C3DD00108F388D0363DCE4A24173C7B2A1379BF7BF6FFFE1E2A28
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDispositionRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.factoryList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'factoryToDispositionRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToDispositionRelationDomain();
    }
}

export default factoryToDispositionRelationDomain;