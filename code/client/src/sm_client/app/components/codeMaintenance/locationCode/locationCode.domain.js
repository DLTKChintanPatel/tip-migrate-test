// LINT_TAG 1F65CB206F121E74C325AF3BAD0774EA27F47B6CF186C77FF83890264AACE056
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class locationCodeDomain {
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
        $log.info( 'locationCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new locationCodeDomain();
    }
}

export default locationCodeDomain;
