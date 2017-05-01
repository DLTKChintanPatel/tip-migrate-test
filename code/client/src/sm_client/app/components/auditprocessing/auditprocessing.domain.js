'use strict';
import $log from 'hlog';

const Audit = new WeakMap();
class AuditProcessingDomain {
    constructor(){
        Audit.set(this,{});
    }

    dumpToLog(){
        $log.info('auditProcessingDomain ', Audit.get(this));
    }

    static factory () {
        return new AuditProcessingDomain();
    }

}

export default AuditProcessingDomain;