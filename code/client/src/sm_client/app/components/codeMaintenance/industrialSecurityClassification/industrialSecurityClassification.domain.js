// LINT_TAG 1679B104668B90DCEEAE600260F36F391FCAFE8EBA91FA86873445BB372E1F20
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
        this.currentSelectedRecord = [];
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