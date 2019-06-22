// LINT_TAG AC3ABFB85E3E261066D15C57FBD3F4B61D43EAAC795B254EB3031A64958638C7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingTypeDomain {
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
        $log.info( 'TmTrainingTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmTrainingTypeDomain();
    }
}

export default TmTrainingTypeDomain;