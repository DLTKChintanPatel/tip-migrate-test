// LINT_TAG AAC7B35F8E117FDF2045C166BAB21BE10E71C7FC5A4B66519D51BA95B3D61020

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
