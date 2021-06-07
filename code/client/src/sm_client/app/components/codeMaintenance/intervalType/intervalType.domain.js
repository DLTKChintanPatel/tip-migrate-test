// LINT_TAG C72104FB33B1AB22DAAF5869D85F6B14DCE19B2010D9E74A5A86E5B0EA84B853
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IntervalTypeDomain {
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
        this.currentSelectedRecord = {};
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
        $log.info( 'IntervalTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new IntervalTypeDomain();
    }
}

export default IntervalTypeDomain;
