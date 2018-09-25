// LINT_TAG EF431256E01D3C272764C34FF26B7385F679B19665240E96F55073474D125388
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