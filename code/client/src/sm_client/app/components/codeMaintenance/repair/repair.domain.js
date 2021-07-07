// LINT_TAG 725EE4135F6B9F84CD3599054EF499A44B97A1D721FD5362B8E2E994F2F28B9F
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
        this.gridSettings = {};
        this.routingListGridData = [];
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
