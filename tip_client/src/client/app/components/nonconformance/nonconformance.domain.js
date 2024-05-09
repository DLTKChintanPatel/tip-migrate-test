
import $log from '../../../hiram-logger.js';

const NC = new WeakMap();

class NonconformanceDomain {
    constructor() {
        NC.set(this, {});
    }
    clear() {
        NC.set(this, {});
        this.setNcCreateObj(null);
        this.setNonconformCloseResponseDto(null);
        this.setNonconformanceListDto(null);
        this.setFromWOStatus(false);  //mob 7/14/16 #32597
        this.setDispositionManagerResponseDto(null);
    }

    addNcData(ndData) {
        NC.set(this, angular.merge(NC.get(this), ndData));
        this.dumpToLog();
    }
    getNcData() {
        return NC.get(this);
    }

    get ncCreateObj() {
        let val = this.getNcData()['ncCreateObj'];
        if (!val) {
            this.addNcData({ ncCreateObj: null });
            val = this.getNcData()['ncCreateObj'];
        }
        return val;
    }
    setNcCreateObj(dto) {
        this.addNcData({ ncCreateObj: null });
        this.addNcData({ ncCreateObj: dto });
        $log.info('ncDomain::ncCreateObj', dto);
    }

    get nonconformCloseResponseDto() {
        let val = this.getNcData()['nonconformCloseResponseDto'];
        if (!val) {
            this.addNcData({ nonconformCloseResponseDto: null });
            val = this.getNcData()['nonconformCloseResponseDto'];
        }
        return val;
    }
    setNonconformCloseResponseDto(dto) {
        this.addNcData({ nonconformCloseResponseDto: null });
        this.addNcData({ nonconformCloseResponseDto: dto });
        $log.info('ncDomain::setNonconformCloseResponseDto', dto);
    }

    get nonconformanceListDto() {
        let val = this.getNcData()['nonconformanceListDto'];
        if (!val) {
            this.addNcData({ nonconformanceListDto: null });
            val = this.getNcData()['nonconformanceListDto'];
        }
        return val;
    }

    setNonconformanceListDto(dto) {
        this.addNcData({ nonconformanceListDto: null });
        this.addNcData({ nonconformanceListDto: dto });
        $log.info('ncDomain::nonconformanceListDto', dto);
    }

    //mob 7/14/16 #32597
    get fromWOStatus() {
        let val = this.getNcData()['fromWOStatus'];
        if (!val) {
            this.addNcData({ fromWOStatus: false });
            val = this.getNcData()['fromWOStatus'];
        }
        return val;
    }
    
    //mob 7/14/16 #32597
    setFromWOStatus(woStatus) {
        this.addNcData({ fromWOStatus: false });
        this.addNcData({ fromWOStatus: woStatus });
        $log.info('ncDomain::fromWOStatus', woStatus);
    }
    
    get dispositionManagerResponseDto() {
        let val = this.getNcData()['dispositionManagerResponseDto'];
        if (!val) {
            this.addNcData({ dispositionManagerResponseDto: null });
            val = this.getNcData()['dispositionManagerResponseDto'];
        }
        return val;
    }
    setDispositionManagerResponseDto(dto) {
        this.addNcData({ dispositionManagerResponseDto: null });
        this.addNcData({ dispositionManagerResponseDto: dto });
        $log.info('ncDomain::setDispositionManagerResponseDto', dto);
    }

    dumpToLog() {
        $log.info('ncDomain', NC.get(this));
    }
    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain
