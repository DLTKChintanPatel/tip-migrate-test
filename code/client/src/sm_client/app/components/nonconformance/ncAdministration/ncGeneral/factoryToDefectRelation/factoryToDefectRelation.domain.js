// LINT_TAG 852D510E701500BC61DBCC2A2CF0EE18EE3BD0DD0B00731A9A796CBE5E890E84
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDefectRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
        this.recordEdited = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'factoryToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToDefectRelationDomain();
    }
}

export default factoryToDefectRelationDomain;