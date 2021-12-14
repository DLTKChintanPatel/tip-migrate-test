// LINT_TAG 90D9576B3EDEDBF87DE1CBF669896AA6F5F0AEF846FFC0522934E500E07FC1B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SurveyApprovalDomain {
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
        $log.info( 'SurveyApprovalDomain ', AP.get( this ) );
    }

    static factory () {
        return new SurveyApprovalDomain();
    }
}

export default SurveyApprovalDomain;