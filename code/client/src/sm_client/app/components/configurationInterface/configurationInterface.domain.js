// LINT_TAG 1A37EF4FAAEB64C3BE98250E7CCF398AFE6F6D410A1FE4A886F34FC2B77C4F95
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