// LINT_TAG 1DA5624348BBE9464F7F76FDB7E94F581456863F91D13C553CC24E515D6AFEA9
'use strict';
const AP = new WeakMap();
class globalProductParametersDomain{
    constructor(){
        AP.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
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
        $log.info( 'globalProductParametersDomain ', AP.get( this ) );
    }

    static factory() {
        return new globalProductParametersDomain();
    }
}

export default globalProductParametersDomain;