// LINT_TAG 5DFFBDBAD95DCF1189CCCFD9C8AB6A6FAEAC64983B76368ACAEBB06EBE78C724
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