// LINT_TAG 8B3F4E7E7A86A33D1254D27B760B24B61D780E85FEA6322AEA7B3503A41B93BD
import $log from 'hlog';

const CM = new WeakMap();

class StatisticalProcessControlDomain {
    constructor() {
        CM.set(this, {});
    }

    dumpToLog() {
        $log.info('StatisticalProcessControlDomain', CM.get(this));
    }

    static factory () {
        return new StatisticalProcessControlDomain();
    }
}

export default StatisticalProcessControlDomain
