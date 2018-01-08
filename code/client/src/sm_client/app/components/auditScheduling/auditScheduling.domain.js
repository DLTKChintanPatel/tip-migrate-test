'use strict';
import $log from 'hlog';

const AS = new WeakMap();
class AuditSchedulingDomain {
    constructor(){
        AS.set(this,{});
    }

    clear() {
        AS.set(this, {});
        this.AmType = {};
    }

    setAmType(type){
        this.AmType = type;
    }

    getAmType(){
        return this.AmType;
    }

    static factory () {
        return new AuditSchedulingDomain();
    }
}

export default AuditSchedulingDomain;
