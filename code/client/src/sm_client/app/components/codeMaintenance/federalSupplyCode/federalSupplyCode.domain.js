// LINT_TAG B5C8658CF64B46555A341295AAFB93322538A10EAFCA6868A48FE9522268A530
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyCodeDomain {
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
        $log.info( 'FederalSupplyCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FederalSupplyCodeDomain();
    }
}

export default FederalSupplyCodeDomain;
