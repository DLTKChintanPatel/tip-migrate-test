// LINT_TAG 42EAC7F6CA8952C6558DABFEC74736C1AE50A0E29A2D1E2A3C107E3E11AFFAE5
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToNotificationRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.gridSettings = {};
        this.programCodeList = [];
        this.programCodeListGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'programToNotificationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new programToNotificationRelationDomain();
    }
}

export default programToNotificationRelationDomain;