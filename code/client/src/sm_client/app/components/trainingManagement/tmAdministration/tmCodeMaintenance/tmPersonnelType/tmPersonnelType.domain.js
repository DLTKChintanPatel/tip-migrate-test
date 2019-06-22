// LINT_TAG F7E2FC7A90CE1B901596CC9BDFC06509E87B66251BA1AEDE3A92EE05E6396EEE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmPersonnelTypeDomain {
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
        $log.info( 'TmPersonnelTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmPersonnelTypeDomain();
    }
}

export default TmPersonnelTypeDomain;