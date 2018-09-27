// LINT_TAG E18336AFE5844AB5B1CA219E0AADA36BD19FFC241840F895219B1EB8A030A496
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