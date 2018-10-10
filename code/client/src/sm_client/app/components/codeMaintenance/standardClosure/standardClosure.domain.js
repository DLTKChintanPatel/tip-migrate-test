// LINT_TAG A2111216C71C22A5D749EB514BFB625AC85223B568F956E2E4BC957E391313B4
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardClosureDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.accessType = "";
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
        $log.info( 'StandardClosureDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardClosureDomain();
    }
}

export default StandardClosureDomain;