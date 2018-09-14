// LINT_TAG CCFA2EDFBAEA6731745FF542A4EF3C9F7D35AD15C99DBE6DEC9F456C83C0D968
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DefectCodeDomain {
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
        $log.info( 'DefectCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DefectCodeDomain();
    }
}

export default DefectCodeDomain;