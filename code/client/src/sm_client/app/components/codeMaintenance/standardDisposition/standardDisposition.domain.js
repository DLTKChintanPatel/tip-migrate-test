// LINT_TAG 71EAB6E82AF1D431DD920088CEFCE0772709C05C0174E0F4CD59C1F498A1DA29
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardDispositionDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentStandardDispositionGridResults = [];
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
        $log.info( 'StandardDispositionDomain ', AP.get( this ) );
    }

    static factory () {
        return new StandardDispositionDomain();
    }
}

export default StandardDispositionDomain;