// LINT_TAG 83FBE4FDFBA23851EC93A2315B91F0EE6F5DAD47D204C9DA3413D94CB7FB84F2
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class procedureToCommonRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.gridSettings = {};
        this.programCodeList = [];
        this.programCodeListGridData = [];
        this.queryData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'procedureToCommonRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new procedureToCommonRelationDomain();
    }
}

export default procedureToCommonRelationDomain;