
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
        let val = this.getNcData()['nonconformCloseResponseDto'];
        if (!val) {
            this.addNcData({ nonconformCloseResponseDto: null });
            val = this.getNcData()['nonconformCloseResponseDto'];
        }
        return val;
    }
    set nonnonconformCloseResponseDto(dto) {
        debugger;
        this.addNcData({ nonconformCloseResponseDto: null });
        this.addNcData({ nonconformCloseResponseDto: dto });
    }
    get ncList() {
        let val = this.getNcData()['ncList'];
        if (!val) {
            this.addNcData({ ncList: null });
            val = this.getNcData()['ncList'];
        }
        return val;
    }
    set ncList(dto) {
        debugger;
        this.addNcData({ ncList: null });
        this.addNcData({ ncList: dto });
    }
    dumpToLog() {
        $log.info('ncDomain', NC.get(this));
    }
    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain
