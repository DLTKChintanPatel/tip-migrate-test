'use strict';
import $log from 'hlog';

const IP = new WeakMap();
class IpInspectDomain {
    constructor(){
        IP.set(this,{});
        
    }

    static factory () {
        return new IpInspectDomain();
    }

}

export default IpInspectDomain;