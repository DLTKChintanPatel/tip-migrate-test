// LINT_TAG 4B89EA4939079E110FB8BC78C601E42F5B0B466FBB80AD7667A669DF3C8C92A6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingMethodDomain {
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
        $log.info( 'TmTrainingMethodDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmTrainingMethodDomain();
    }
}

export default TmTrainingMethodDomain;