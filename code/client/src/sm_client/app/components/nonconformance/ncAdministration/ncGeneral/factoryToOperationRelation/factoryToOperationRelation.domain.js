// LINT_TAG 607102460F20FBDA539B949360F7220DA1AF97C1BCD088A78D8A911238331223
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
        this.mapSourceGridData = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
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