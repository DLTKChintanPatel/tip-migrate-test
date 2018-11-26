// LINT_TAG 9E959F3252CF8EA99102F7C89DFDEF48C1838F701DA4AB3DA07D98D5B0C2D0DD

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
