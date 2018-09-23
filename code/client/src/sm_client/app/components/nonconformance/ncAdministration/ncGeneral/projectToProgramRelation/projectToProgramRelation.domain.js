// LINT_TAG 283E5B243C7B4B1266A5BBD67A4423E0B100312E0A0316DF0DA841D00879B2C2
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