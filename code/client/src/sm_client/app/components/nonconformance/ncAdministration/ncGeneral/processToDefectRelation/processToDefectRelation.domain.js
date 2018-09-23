// LINT_TAG 553F0AC965C12997FD57D7C78970772DD53D41303E907C8D9BA62250317D3A73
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