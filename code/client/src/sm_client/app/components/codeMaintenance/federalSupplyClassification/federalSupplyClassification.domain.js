// LINT_TAG 991901422008C1F1768D0F5539E99113D122C4B5C82A9E269FBDCBBAB9C2F33C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyClassificationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.gridSettings = {};
        this.usingChildren = false;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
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

    dumpToLog () {
        $log.info( 'FederalSupplyClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new FederalSupplyClassificationDomain();
    }
}

export default FederalSupplyClassificationDomain;