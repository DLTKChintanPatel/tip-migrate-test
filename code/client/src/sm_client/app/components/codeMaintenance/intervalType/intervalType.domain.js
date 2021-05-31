// LINT_TAG 869DCE11DA59BA826966F34DE4CC5F3C97D6B09DFC0F228CC63A4ED715FE3A14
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
        this.gridSettings = null;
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