// LINT_TAG A8D88AD649573A068462B9A47AFB80DC3EA5E75A6727A6A1546DF54BE96CDCDB
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToOperationRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.factoryList = {};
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
        $log.info( 'factoryToOperationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToOperationRelationDomain();
    }
}

export default factoryToOperationRelationDomain;