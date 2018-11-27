// LINT_TAG 2FB93A62036B3F45E059E49013306E03158B05FE5614849FD1FA39A53332BB4B
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class defectLocationToDefectRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.defectLocationList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'defectLocationToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new defectLocationToDefectRelationDomain();
    }
}

export default defectLocationToDefectRelationDomain;