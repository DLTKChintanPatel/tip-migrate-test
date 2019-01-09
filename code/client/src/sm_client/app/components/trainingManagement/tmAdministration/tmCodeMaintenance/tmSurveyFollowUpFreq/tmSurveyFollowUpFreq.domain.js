// LINT_TAG B296519D118C5A107CDB41842D48785A9D9721819CC2F112A8AD46C569D6EA10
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
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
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