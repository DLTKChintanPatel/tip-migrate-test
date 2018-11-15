// LINT_TAG BC7307346B11022DCF4D90ED037BD69D40FC58140EC6F32A0255D955AB1163BB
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
        this.originalGridData = []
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