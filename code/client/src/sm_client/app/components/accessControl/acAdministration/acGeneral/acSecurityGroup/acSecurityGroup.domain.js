// LINT_TAG A32D8706AFEBB16F3F60FD288FDB119A301AA46ECD82365032EACB9B4A46C0CF
'use strict';
const AP = new WeakMap();
class acSecurityGroupDomain{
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
        $log.info( 'acSecurityGroupDomain ', AP.get( this ) );
    }

    static factory() {
        return new acSecurityGroupDomain();
    }
}

export default acSecurityGroupDomain;