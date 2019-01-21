// LINT_TAG DBA4FC0ACA118B4275D7EF46B6C77BA2E629A1899A9C82EE19DDAC1F5B7AEA41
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
        $log.info( 'tmClassSchedulingDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmClassSchedulingDomain();
    }
}

export default tmClassSchedulingDomain;
