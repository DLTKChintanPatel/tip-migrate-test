// LINT_TAG D8BFB40FB19E2EE8DE22372C404F176435BE0390FEBC1ADE4E05FA9F29989F85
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