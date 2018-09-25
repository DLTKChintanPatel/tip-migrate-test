// LINT_TAG AC5C3D49E500C299FCC3F5F89BB4C2C2C20563C0F459B06FC9F5DDA9255CB3F7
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