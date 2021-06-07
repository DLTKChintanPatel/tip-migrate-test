// LINT_TAG 92A56C8C6E7B48E496F1F0A97888ABFF199A33C5063D7510C918B71EBA587538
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
        this.deleteOrReactivateDataFinished = false;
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
