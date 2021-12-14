// LINT_TAG 100E12A3B2AE01C4E1F37B6408B71962EF75EBE00159956497E7BAEB15E1DC94
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSkillClassificationDomain {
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
        $log.info( 'TmSkillClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmSkillClassificationDomain();
    }
}

export default TmSkillClassificationDomain;