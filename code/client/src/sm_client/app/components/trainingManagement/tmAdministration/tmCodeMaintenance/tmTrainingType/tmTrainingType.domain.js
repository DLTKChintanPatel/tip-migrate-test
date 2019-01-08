// LINT_TAG E578FEF5D50619CAAB081CC0304481E6FD39AD6B61537D04B20934CE411F3E46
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