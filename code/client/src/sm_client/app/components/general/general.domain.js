// LINT_TAG E90ADB91ED8E8F9056FC8F07BFB489F5B22A4A285F0F8C8B4BDB55948C10F69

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
