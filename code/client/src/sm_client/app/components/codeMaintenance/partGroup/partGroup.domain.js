// LINT_TAG BB012494034ED4EF5498BC423F411F583AE67411258D2C03F543490EED235565
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupDomain {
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
        $log.info( 'PartGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartGroupDomain();
    }
}

export default PartGroupDomain;
