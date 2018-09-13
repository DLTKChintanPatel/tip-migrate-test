// LINT_TAG 81D03DC350C59D3145268BEA1C256BE8EEB5C6979E24779E597D23D2F98CCB08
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