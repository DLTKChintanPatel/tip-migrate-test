// LINT_TAG 1D57D4117DD9C32205F61EF742EAFA0AF8C93D88606C6128A72F91960CD514FF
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