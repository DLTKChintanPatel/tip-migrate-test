'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditSchedulingDomain {
    constructor(){
        AP.set(this,{});
    }
}

export default AuditSchedulingDomain;
