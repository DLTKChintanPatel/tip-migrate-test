// LINT_TAG 48F0EB90B1C0271A798FF297B9AB662015E643227B540F1F2D602D4E554E4EAC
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
