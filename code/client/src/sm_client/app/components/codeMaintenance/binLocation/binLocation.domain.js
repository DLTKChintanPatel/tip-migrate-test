// LINT_TAG 682FF7C2317ACB9D9F6807F3588074CCEF4C38340A9BD94C68E3182A2811B011
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class BinLocationDomain {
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

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'binLocationDomain ', AP.get( this ) );
    }

    static factory () {
        return new BinLocationDomain();
    }
}

export default BinLocationDomain;