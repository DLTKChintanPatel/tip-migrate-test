// LINT_TAG A567599A3ECCD308E8999EE5C72E7CF08C6ACEB7CB40A2611792FA5A49EBC35C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IndustrialSecurityClassificationDomain {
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
        $log.info( 'IndustrialSecurityClassificationDomain ', AP.get( this ) );
    }  

    static factory () {
        return new IndustrialSecurityClassificationDomain();
    }
}

export default IndustrialSecurityClassificationDomain;