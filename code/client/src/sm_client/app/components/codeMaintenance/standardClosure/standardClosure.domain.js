// LINT_TAG 6EDC8AF9EA12BC4E108F65F3D13B8A1833DF1B6F727506259D0F58BADB7685B7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardClosureDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.accessType = "";
        this.currentStandardClosureGridResults = [];
        this.allAttachmentBarSettings = [];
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
        this.allAttachmentBarSettings = [];
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'StandardClosureDomain ', AP.get( this ) );
    }

    static factory () {
        return new StandardClosureDomain();
    }
}

export default StandardClosureDomain;