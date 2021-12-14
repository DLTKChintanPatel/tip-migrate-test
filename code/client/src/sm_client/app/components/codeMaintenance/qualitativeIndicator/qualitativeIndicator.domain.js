// LINT_TAG E4567897BF74131D0EC6F57AAE7811B7A197AAA8CC6A021B739E5D1953323947
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class QualitativeIndicatorDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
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
        $log.info( 'QualitativeIndicatorDomain ', AP.get( this ) );
    }

    static factory () {
        return new QualitativeIndicatorDomain();
    }
}

export default QualitativeIndicatorDomain;