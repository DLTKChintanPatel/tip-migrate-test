// LINT_TAG 4B955C571675C63F22A87509BB2B99FC5919675735E22211EC3D5DC3ED977274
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