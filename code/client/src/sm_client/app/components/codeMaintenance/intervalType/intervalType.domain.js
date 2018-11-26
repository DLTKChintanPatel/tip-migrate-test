// LINT_TAG 9D944290317FF88F0A7AB26CEB37878E587880708DEC3C2A91AACBE2C1AC8519
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IntervalTypeDomain {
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
        $log.info( 'IntervalTypeDomain ', AP.get( this ) );
    }  

    static factory () {
        return new IntervalTypeDomain();
    }
}

export default IntervalTypeDomain;