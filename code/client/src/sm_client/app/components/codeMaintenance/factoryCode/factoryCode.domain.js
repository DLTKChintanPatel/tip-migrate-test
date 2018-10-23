// LINT_TAG EB0F38EBAAED4A3261933CCEB5690D916607408090F5F36248F5F1B793E7BC43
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
