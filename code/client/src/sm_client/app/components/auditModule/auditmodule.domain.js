'use strict';
import $log from 'hlog';

const Audit = new WeakMap();
class AuditModuleDomain {
    constructor(){
        Audit.set(this,{});
    }

    dumpToLog(){
        $log.info('auditModuleDomain ', Audit.get(this));
    }

    static factory () {
        return new AuditModuleDomain();
    }

}

export default AuditModuleDomain;