// LINT_TAG 6CD8CBF574D52BD245FD02E021FE36DCDC9AECCDF418F0DAF0F8B1EC84E00DD4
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
        this.usingChildren = false;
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