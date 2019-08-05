// LINT_TAG 7A0DF54A47D0B3641DC555B3D1876088AE29F56491A0EE53B72854956CBEA99E
'use strict';

const AP = new WeakMap();

class businessUnitEmailIntegrationDomain {
    constructor() {
        AP.set( this, {} );
        this.clear();
    }

    clear() {
        this.agentDetail = [];
    }

    static factory() {
        return new businessUnitEmailIntegrationDomain();
    }
}

export default businessUnitEmailIntegrationDomain;