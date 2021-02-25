// LINT_TAG F802125F5A9E866EDCED84A051C29829C85121CC5E0C34D587B595053147AF31
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DispositionCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentDispositionCodeGridResults = [];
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
        $log.info( 'DispositionCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new DispositionCodeDomain();
    }
}

export default DispositionCodeDomain;