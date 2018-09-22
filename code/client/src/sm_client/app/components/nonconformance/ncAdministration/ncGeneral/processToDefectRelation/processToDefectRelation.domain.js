// LINT_TAG C1F6F88F889018C22A7CB18FB8913CDE13136C1D365D24CB5C2EE13C9B992106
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