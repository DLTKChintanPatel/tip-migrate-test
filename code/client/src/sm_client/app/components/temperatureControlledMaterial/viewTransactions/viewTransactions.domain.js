// LINT_TAG 23653CC039EFC27B3A9D81C728017138D9606E7DDB7BF363E761DE62A66E3B8E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class viewTransactionsDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];

        this.addCol = {showLine: {'val': true, 'display': 'ACTIVE'}};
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
        $log.info( 'viewTransactionsDomain ', AP.get( this ) );
    }

    static factory () {
        return new viewTransactionsDomain();
    }
}

export default viewTransactionsDomain;
