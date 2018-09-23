// LINT_TAG 22EFE1946B25BC72C3D227F34CBF784185775162430205A1C32F31F9812AF682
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