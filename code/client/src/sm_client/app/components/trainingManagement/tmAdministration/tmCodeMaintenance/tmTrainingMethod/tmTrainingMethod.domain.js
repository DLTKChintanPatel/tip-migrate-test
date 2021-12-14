// LINT_TAG 5443A781AA222163715698906E3AE7031D4D3A8E9B9CA2DB45B153987EFCA4CD
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingMethodDomain {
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
        this.usingChildren = false;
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
        $log.info( 'TmTrainingMethodDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmTrainingMethodDomain();
    }
}

export default TmTrainingMethodDomain;