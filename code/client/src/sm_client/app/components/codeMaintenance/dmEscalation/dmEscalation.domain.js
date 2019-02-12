// LINT_TAG 4B466DE3D47D6B5D5F74DFC0F6B88EA81AA7CC6D9906CB5DF4FCCFD482C9E0B4
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmEscalationDomain {
    constructor() {
        AP.set(this, {});
        this.clear();
    }


    clear() {
        AP.set(this, {});
        this.queryData = {};
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentGridDataResults = [];
        this.toggleBtn = 1;
        this.recordEdited = false;
    }

    dumpToLog() {
        $log.info('dmEscalationDomain ', AP.get(this));
    }

    static factory() {
        return new dmEscalationDomain();
    }
}

export default dmEscalationDomain;
