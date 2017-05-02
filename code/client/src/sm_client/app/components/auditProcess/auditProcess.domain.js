'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditProcessDomain {
    constructor(){
        AP.set(this,{});

    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ',AP.get(this));
    }
    static factory () {
        return new AuditProcessDomain();
    }
}

export default AuditProcessDomain;
