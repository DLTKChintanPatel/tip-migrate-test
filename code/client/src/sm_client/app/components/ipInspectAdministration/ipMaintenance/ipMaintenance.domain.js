// LINT_TAG B9888248D8B43051A9127790929F48F530C122831C2104166C63B57C6072F701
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