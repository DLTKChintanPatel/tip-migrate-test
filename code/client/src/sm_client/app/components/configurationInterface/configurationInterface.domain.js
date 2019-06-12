// LINT_TAG E02F66C6F0CEE5B2057347E88B8C3D8A9F8B9FD829C0DB43664A911C8D50573E
'use strict';
const AP = new WeakMap();
class configurationInterfaceDomain {
    constructor() {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataFromInterface = {};
        this.hostOrganizationMapOpen = false;
    }

    static factory() {
        return new configurationInterfaceDomain();
    }
}

export default configurationInterfaceDomain;