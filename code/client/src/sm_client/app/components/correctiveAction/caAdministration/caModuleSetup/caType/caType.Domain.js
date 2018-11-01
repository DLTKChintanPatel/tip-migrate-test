// LINT_TAG BA5CD3DDD51007EA575B47844DC7DD98920A606748EA2C2627A5EA5979732559
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CaTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.caTypeGridData = [];
        this.caTypeGridResults = [];
    }

    dumpToLog () {
        $log.info( 'caTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CaTypeDomain();
    }
}

export default CaTypeDomain;