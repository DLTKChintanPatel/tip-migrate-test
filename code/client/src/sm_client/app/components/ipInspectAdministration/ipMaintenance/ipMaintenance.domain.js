// LINT_TAG C0EA1FAA89D65C91BB47C948C35B2C53A3D8FE96391D9A6E750CA162F0A496B7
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
        this.ipMaintenanceListGridData = [];
        this.flagChange = false;
        this.gSerialAssign = null;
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