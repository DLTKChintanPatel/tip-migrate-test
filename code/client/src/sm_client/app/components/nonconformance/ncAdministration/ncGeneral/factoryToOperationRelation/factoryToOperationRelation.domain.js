// LINT_TAG 9C4AC32047D42F9912F65C44384D428691D45936EDA127147CE578DA5E8A2D24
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