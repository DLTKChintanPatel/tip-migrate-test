// LINT_TAG BE6D322A7D01B41C91EDA59B340B2660C2B2C3181E1E4AC60BAA14F7ADEB51CF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StockRoomDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = [];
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
        $log.info( 'StockRoomDomain ', AP.get( this ) );
    }  

    static factory () {
        return new StockRoomDomain();
    }
}

export default StockRoomDomain;