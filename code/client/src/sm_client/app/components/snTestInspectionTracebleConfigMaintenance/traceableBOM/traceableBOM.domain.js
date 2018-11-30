// LINT_TAG 61120D30D5091AA7D34C6A674AC0E7997ADC9C7C7263E73B5EBC24500F8B0092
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
        this.query = {}
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'traceableBOMDomain ', AP.get( this ) );
    }

    static factory () {
        return new TraceableBOMDomain();
    }
}

export default TraceableBOMDomain;