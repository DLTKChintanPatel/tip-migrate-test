// LINT_TAG 3843FBD4EDC490D7C50584CA114729C8C014310F0B158ADDC459A34451F27DC5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetCriticalitycodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        //this.currentSelectedRecord = [];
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
        $log.info( 'AssetCriticalitycodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetCriticalitycodeDomain();
    }
}

export default AssetCriticalitycodeDomain;