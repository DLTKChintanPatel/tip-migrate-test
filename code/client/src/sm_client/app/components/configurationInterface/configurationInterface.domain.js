// LINT_TAG 4702992A40B4233C8CA7F04F6FF358F3E07113943BEB114DC86ECB2FAED05F3A
'use strict';
const AP = new WeakMap();
class configurationInterfaceDomain{
    constructor(){
        AP.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataFromInterface = {};
    }


    static factory() {
        return new configurationInterfaceDomain();
    }
}

export default configurationInterfaceDomain;