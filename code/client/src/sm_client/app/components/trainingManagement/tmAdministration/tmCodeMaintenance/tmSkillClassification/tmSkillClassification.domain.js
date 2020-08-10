// LINT_TAG AEE4DE07B5A803DED7C4DC598AB713E724D9F488BB5BCBFBC6E72D5F61050377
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
        this.currentGridResults = [];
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
        $log.info( 'TmSkillClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmSkillClassificationDomain();
    }
}

export default TmSkillClassificationDomain;