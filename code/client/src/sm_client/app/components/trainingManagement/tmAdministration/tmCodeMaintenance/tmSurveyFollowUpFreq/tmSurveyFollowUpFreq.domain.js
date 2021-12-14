// LINT_TAG F3177359FC4267E0353B43CBF653F8F33CE4DFA2231E9A24BD922E1F4F051001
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
        $log.info( 'TmSurveyFollowUpFreqDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmSurveyFollowUpFreqDomain();
    }
}

export default TmSurveyFollowUpFreqDomain;