import $log from 'hlog';

const CM = new WeakMap();

class AccessControlDomain {
    constructor() {
        CM.set(this, {});
    }

    dumpToLog() {
        $log.info('AccessControlDomain', CM.get(this));
    }

    static factory () {
        return new AccessControlDomain();
    }
}

export default AccessControlDomain
