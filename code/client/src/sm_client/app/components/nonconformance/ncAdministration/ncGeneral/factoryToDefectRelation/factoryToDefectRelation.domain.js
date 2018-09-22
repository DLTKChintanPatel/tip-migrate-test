// LINT_TAG D595B3E801629D7DD936C375AD9C80B769B16A8F74005B8B6D11D97E38E20D38
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDefectRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.factoryCodeList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'factoryToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToDefectRelationDomain();
    }
}

export default factoryToDefectRelationDomain;