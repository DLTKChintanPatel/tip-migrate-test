// LINT_TAG CECAD0DBE0508962FD2E69DF9AAAF30F5D865033AF204BE7E59E9CECC71397D3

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
