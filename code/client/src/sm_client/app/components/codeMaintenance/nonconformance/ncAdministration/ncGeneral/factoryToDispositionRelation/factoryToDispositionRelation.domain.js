// LINT_TAG 9FEA61FB4DFAFB2F96BC0CCD2ECF1AF5ACF1E9E418A1AEE60C193D9A6932F939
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