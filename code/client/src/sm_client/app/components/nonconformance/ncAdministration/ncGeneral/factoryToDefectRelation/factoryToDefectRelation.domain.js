// LINT_TAG 9A002AE8D1A9A6801CDF746F6C069BC6A4CC5D20E8F812EEE569ADDE55894A86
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