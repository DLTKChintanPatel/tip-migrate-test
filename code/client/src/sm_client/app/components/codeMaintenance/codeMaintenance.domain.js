
import $log from 'hlog';

const CM = new WeakMap();

class CodeMaintenanceDomain {
    constructor() {
        CM.set(this, {});
    }

    dumpToLog() {
        $log.info('codeMaintenanceDomain', CM.get(this));
    }

    static factory () {
        return new CodeMaintenanceDomain();
    }
}

export default CodeMaintenanceDomain
