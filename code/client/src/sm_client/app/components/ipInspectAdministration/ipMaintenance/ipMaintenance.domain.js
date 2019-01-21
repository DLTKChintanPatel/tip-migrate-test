// LINT_TAG AAF24DB06F3C4400A3D95DE367EFD36F8C392369E41168487EF2E51208880709
'use strict';
import $log from 'hlog';

const IP = new WeakMap();
class IpMaintenanceDomain {
    constructor () {
        IP.set( this, {} );
        this.ipType = null;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = { };
        this.ipInspectListGridData = [];
        this.flagChange = false;
    }

    getFlagChange () {
        return this.flagChange;
    }

    setFlagChange ( newVal ) {
        this.flagChange = newVal ? true : false;
    }

    static factory () {
        return new IpMaintenanceDomain();
    }
}

export default IpMaintenanceDomain;