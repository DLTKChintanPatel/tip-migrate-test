// LINT_TAG D8CCD364F51E78ABF1C8F81112436F6A5B49E6E293F5507FD8737EDC23866EF7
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