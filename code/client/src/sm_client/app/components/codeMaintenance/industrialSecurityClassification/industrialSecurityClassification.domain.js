// LINT_TAG 2911372378851C3F94D617589733CABB2BEAC1AEB7697347523C474E60F0DF56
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