// LINT_TAG 8FEBC58E089DCF0A5C85BF7D1F9C4F821D563606B014B9F27BD3EA63B7076E2B
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDefectRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
        this.recordEdited = false;
        this.usingChildren = false;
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