// LINT_TAG B4B4DDB7F6416CA8EDA241606ECC01BE6DF4CD427C4F3260F82B2C2832A22007
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IndustrialSecurityClassificationDomain {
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
        this.currentSelectedRecord = [];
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
        $log.info( 'IndustrialSecurityClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new IndustrialSecurityClassificationDomain();
    }
}

export default IndustrialSecurityClassificationDomain;
