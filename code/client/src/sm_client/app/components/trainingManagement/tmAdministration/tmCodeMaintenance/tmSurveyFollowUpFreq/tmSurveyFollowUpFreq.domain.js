// LINT_TAG FA5809FE162A09AB058DDFE187CF29C0CC1CAED628FE7D3A1E0D4E023152441D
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