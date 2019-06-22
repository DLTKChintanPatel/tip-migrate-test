// LINT_TAG 520469E19166C20389837232098512BDF3E745CCD23599196A65340E8129FADC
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