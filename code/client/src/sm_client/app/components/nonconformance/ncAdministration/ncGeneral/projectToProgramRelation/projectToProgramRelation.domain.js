// LINT_TAG E28D503A36B213DB54128262889CD9032D2BF45D07AA442B8D9BAC2A0B7EE767
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class projectToProgramRelationDomain{
    constructor(){
        AP.set( this, {} );
        this.projectList = {};
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'projectToProgramRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new projectToProgramRelationDomain();
    }
}

export default projectToProgramRelationDomain;