// LINT_TAG 2A9FD923AFC9E76192BB6C457871D65C8F1C6B9E7C18BCF468560D84A50DD965
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmSkillClassificationDomain {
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
        $log.info( 'TmSkillClassificationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmSkillClassificationDomain();
    }
}

export default TmSkillClassificationDomain;