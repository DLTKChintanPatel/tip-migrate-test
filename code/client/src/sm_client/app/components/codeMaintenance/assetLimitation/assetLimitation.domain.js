// LINT_TAG 14A5006EAF72D9F542A480C76306D67D14975721786E60F853504CD8A0E399EC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetLimitationDomain {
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
        this.currentSelectedRecord = [];
        this.deleteOrReactivateDataFinished = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        if (!this.originalGridData) {
            this.originalGridData = [];
        }
        if (!this.currentGridResults) {
            this.currentGridResults = [];
        }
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
        $log.info( 'AssetLimitationDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetLimitationDomain();
    }
}

export default AssetLimitationDomain;