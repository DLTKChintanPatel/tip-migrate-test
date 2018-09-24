// LINT_TAG D62B3A05038BEE398C9A1296174191AC3CDF0A51A0CC4D7FCFF21EC795BC0916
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