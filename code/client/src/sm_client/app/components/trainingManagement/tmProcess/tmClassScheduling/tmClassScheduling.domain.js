// LINT_TAG F6ECA7D37E2D6E43BD4226EFCAA59C3CCE0CEED93E1F92DA612379FCC55F866
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class tmClassSchedulingDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalRecord = {};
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
    
    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'tmClassSchedulingDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmClassSchedulingDomain();
    }
}

export default tmClassSchedulingDomain;
