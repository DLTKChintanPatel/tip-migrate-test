// LINT_TAG 1E8688A1626D89044F37E286AD230C9B2A0E33ECB53BB0185081CF04895D2B4A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSurveyFollowUpFreqDomain {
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
        $log.info( 'TmSurveyFollowUpFreqDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmSurveyFollowUpFreqDomain();
    }
}

export default TmSurveyFollowUpFreqDomain;