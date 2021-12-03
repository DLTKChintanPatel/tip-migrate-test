// LINT_TAG 3E5CA5400FAA215378705E44788335750186359757E75C03FE8955ADCEC5052E
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class projectToProgramRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.projectList = [];
        this.projectListGridData = [];
        this.selectedProject = null;
        this.selectedProjectIndex = -1;
        this.gridSettings = {};
        this.usingChildren = false;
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