// LINT_TAG 4C90884263FACEB3C56314B8AE008760B1B78B77A0496FE4398B998319546FCC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FactoryCodeDomain {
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
        $log.info( 'FactoryCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FactoryCodeDomain();
    }
}

export default FactoryCodeDomain;
