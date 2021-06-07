// LINT_TAG C40B6C6D77D51D1B2DBDB54B2202E41A054D68178C0E2D418B85D6E2CDC90BB7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RepairDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.deleteOrReactivateDataFinished = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'RepairDomain ', AP.get( this ) );
    }

    static factory () {
        return new RepairDomain();
    }
}

export default RepairDomain;