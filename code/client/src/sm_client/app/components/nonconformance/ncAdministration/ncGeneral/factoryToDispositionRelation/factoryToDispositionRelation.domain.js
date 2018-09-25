// LINT_TAG 935D68F7AD7F470814DAC112D21165CACCA3F807DEC6BC3D49FF83E774F068B7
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