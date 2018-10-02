// LINT_TAG 7A6E8A81849DE19C1C6A959BF1D99DC907E859F6CE5F9221415B5B7D5EB32889
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class processToDefectRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.processList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'processToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new processToDefectRelationDomain();
    }
}

export default processToDefectRelationDomain;