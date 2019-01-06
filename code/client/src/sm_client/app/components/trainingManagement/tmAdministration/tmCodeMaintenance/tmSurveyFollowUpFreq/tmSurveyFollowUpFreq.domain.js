// LINT_TAG 57C1546C98EDCF72AB739787129D2275B55335F57B847D3F5B8AA9D06415F3BB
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