// LINT_TAG 94EB982A82147368FB511A01C0CC493B3DCCC80DC8377DC85A3FE000706F389F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MDCategoryDomain {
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
        $log.info( 'MDCategoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new MDCategoryDomain();
    }
}

export default MDCategoryDomain;