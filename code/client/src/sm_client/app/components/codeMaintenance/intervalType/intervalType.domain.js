// LINT_TAG 2417481A06924B119F82B47DB077842846B9B0F69E13FA9624FCA815B956B3AE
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
        this.currentSelectedRecord = {};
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