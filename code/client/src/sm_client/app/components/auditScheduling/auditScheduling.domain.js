'use strict';
import $log from 'hlog';

const AS = new WeakMap();
class AuditSchedulingDomain {
    constructor(){
        AS.set(this,{});
    }

    static factory () {
        return new AuditSchedulingDomain();
    }
}

export default AuditSchedulingDomain;
