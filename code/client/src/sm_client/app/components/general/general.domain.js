// LINT_TAG 4EEF2DF43521EE6F0D6ED187FB036C897F33CEC9A92D6B3BBD87BA59359B2821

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
