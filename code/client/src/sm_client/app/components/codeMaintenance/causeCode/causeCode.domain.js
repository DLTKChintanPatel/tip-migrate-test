// LINT_TAG C85CD765E0903BD245EE174B1AF803EFEE6E1E0601E8D83E95E85C7D713B6A64
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CauseCodeDomain {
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
        $log.info( 'causeCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CauseCodeDomain();
    }
}

export default CauseCodeDomain;