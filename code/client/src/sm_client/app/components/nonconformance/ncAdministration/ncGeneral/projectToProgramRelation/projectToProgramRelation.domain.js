// LINT_TAG 3038FC988B017C90613A3385DD94E61425EDBD92F63B6D99949D5B443CEE7126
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