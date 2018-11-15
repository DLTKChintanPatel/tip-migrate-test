// LINT_TAG AD4AA57CE9DE1E42F540C2262DD6A4F88E7E0EE60860AA028E446D020FD9E688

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
