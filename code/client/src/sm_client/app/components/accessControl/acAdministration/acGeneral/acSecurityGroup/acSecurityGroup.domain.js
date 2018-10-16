// LINT_TAG A48C2CAAC960EC057ACECF898A266C99A16B9D20E9441DDB832126C9BBE177DA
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