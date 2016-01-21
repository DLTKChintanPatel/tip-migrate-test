
import $log from 'hlog';

const NC = new WeakMap();

class NonconformanceDomain {
    constructor() {
        NC.set(this, {});

    }
    addNcData(ndData) {
        NC.set(this, angular.merge(NC.get(this), ndData));
        this.dumpToLog();
    }
    getNcData() {
        return NC.get(this);
    }
    get nonconformCloseResponseDto() {
        return this.getNcData()['nonconformCloseResponseDto'];
    }
    dumpToLog() {
        $log.info('ncDomain', NC.get(this));
    }
    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain
