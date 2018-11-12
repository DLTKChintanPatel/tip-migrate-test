
import $log from 'hlog';

const CM = new WeakMap();

class GeneralDomain {
    constructor() {
        CM.set(this, {});
    }

    dumpToLog() {
        $log.info('generalDomain', CM.get(this));
    }

    static factory () {
        return new GeneralDomain();
    }
}

export default GeneralDomain
