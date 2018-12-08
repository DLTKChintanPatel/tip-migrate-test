// LINT_TAG 13D9BA8208B4BDBD48AA131CF5BCE2880CE5C0FEF470A4F86F60DCDC185FCD19
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TraceableBOMDomain {

    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.traceableBOMUpperListGridData = [];
        this.query = {
            active: true
        };
        this.itemConfigRequired = null;
        this.modKeyMemo = '';
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.memoTextEdited = false;
        this.itemConfigRequired = null;
        this.modKeyData = false;
    }

    dumpToLog () {
        $log.info( 'traceableBOMDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableBOMDomain();
    }
}

export default TraceableBOMDomain;