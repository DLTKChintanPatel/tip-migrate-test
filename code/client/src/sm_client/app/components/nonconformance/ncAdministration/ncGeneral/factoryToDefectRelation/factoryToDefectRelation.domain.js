// LINT_TAG 9064560C2B978B537B2663383900413B75B8159B2DFAA84DCF67485189F22304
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