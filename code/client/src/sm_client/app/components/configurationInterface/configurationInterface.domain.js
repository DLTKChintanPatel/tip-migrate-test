// LINT_TAG 686B0310716806FE1839B1F84FC942C363EBF9A3C5621AF9EB2C16E86BC6250F
'use strict';
const AP = new WeakMap();
class configurationInterfaceDomain {
    constructor() {
        AP.set( this, {} );
        this.clear();
    }

    clear() {
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataFromInterface = {};
        this.currentSelectedAgent = {};
        this.currentSelectedRecord = {};
        this.currentScreenName = '';
        this.runOnceEnabled = false;
        this.hostOrganizationMapOpen = false;
    }

    static factory() {
        return new configurationInterfaceDomain();
    }
}

export default configurationInterfaceDomain;