// LINT_TAG CBACE4D0C907E5876E98B5D72A1BBA59EDD2FF9CE470B4F89BFC45BBACAED7EF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DMTaskCodeDomain {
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
        $log.info( 'DMTaskCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DMTaskCodeDomain();
    }
}

export default DMTaskCodeDomain;