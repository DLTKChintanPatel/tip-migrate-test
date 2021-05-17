// LINT_TAG DED84BB71BC8B43DC447E50FE861255372E09380B8F23EFEA9DE8C6D92E4A94F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PreventionControlDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = {};
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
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
        $log.info( 'preventionControlDomain ', AP.get( this ) );
    }

    static factory () {
        return new PreventionControlDomain();
    }
}

export default PreventionControlDomain;