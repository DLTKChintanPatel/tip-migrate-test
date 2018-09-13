// LINT_TAG CD1ADB5ED7CB87F1F66F58D8BBD39485DBF49D4ACE9CB62F7278FD541F919CD3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DispositionCodeDomain {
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
        $log.info( 'DispositionCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DispositionCodeDomain();
    }
}

export default DispositionCodeDomain;