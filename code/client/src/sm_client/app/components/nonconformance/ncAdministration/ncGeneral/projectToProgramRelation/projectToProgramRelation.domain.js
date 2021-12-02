// LINT_TAG D0C1C32B8033875D44C61222296621B2B09A6C2EB3ABA1E48DC33F2EF6A51ABD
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