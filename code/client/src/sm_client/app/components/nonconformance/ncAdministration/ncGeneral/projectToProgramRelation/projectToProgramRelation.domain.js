// LINT_TAG 2B9C21046DCBAF358A7A6D288E09EF93F4FE73BF179D332AC390BB8787D9892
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