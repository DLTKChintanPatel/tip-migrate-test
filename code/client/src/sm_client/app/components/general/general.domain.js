// LINT_TAG 5FD049B57D6CBB75AF94404DFF04DD1E39B44EE8A7C5D6FC78B52CA341A34DBF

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
