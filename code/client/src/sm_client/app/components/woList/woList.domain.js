
import $log from 'hlog';

const WO = new WeakMap();

class WoListDomain {
    constructor() {
        WO.set(this, {});
        //this.searchDetails ={};
        console.log("Domain");
        this.clicked = false;
        this.allowDashboardConfig = false;
    }

    setCleanStorage(){
    console.log("Deleted.....");
       WO.set(this,{});
    }

    setFlag(){
        this.clicked = true;
        concole.log(this.clicked,"setFlag");

    }

    get isClicked(){
        return this.clicked;
    }

    setStoreData(woData) {
        WO.set(this, woData);
        //this.setCleanStorage1();
        //console.log(!(WO.get(this)));
    }

    get queryData(){

        return WO.get(this);
    }





    // clear() {
    //     this.setNcCreateObj(null);
    //     this.setNonconformCloseResponseDto(null);
    //     this.setNonconformanceListDto(null);
    //     this.setFromWOStatus(false);  //mob 7/14/16 #32597
    // }

    // addNcData(ndData) {
    //     NC.set(this, angular.merge(NC.get(this), ndData));
    //     this.dumpToLog();
    // }
    // getNcData() {
    //     return NC.get(this);
    // }

    // get ncCreateObj() {
    //     let val = this.getNcData()['ncCreateObj'];
    //     if (!val) {
    //         this.addNcData({ ncCreateObj: null });
    //         val = this.getNcData()['ncCreateObj'];
    //     }
    //     return val;
    // }
    // setNcCreateObj(dto) {
    //     this.addNcData({ ncCreateObj: null });
    //     this.addNcData({ ncCreateObj: dto });
    //     $log.info('ncDomain::ncCreateObj', dto);
    // }

    // get nonconformCloseResponseDto() {
    //     let val = this.getNcData()['nonconformCloseResponseDto'];
    //     if (!val) {
    //         this.addNcData({ nonconformCloseResponseDto: null });
    //         val = this.getNcData()['nonconformCloseResponseDto'];
    //     }
    //     return val;
    // }
    // setNonconformCloseResponseDto(dto) {
    //     this.addNcData({ nonconformCloseResponseDto: null });
    //     this.addNcData({ nonconformCloseResponseDto: dto });
    //     $log.info('ncDomain::setNonconformCloseResponseDto', dto);
    // }

    // get nonconformanceListDto() {
    //     let val = this.getNcData()['nonconformanceListDto'];
    //     if (!val) {
    //         this.addNcData({ nonconformanceListDto: null });
    //         val = this.getNcData()['nonconformanceListDto'];
    //     }
    //     return val;
    // }

    // setNonconformanceListDto(dto) {
    //     this.addNcData({ nonconformanceListDto: null });
    //     this.addNcData({ nonconformanceListDto: dto });
    //     $log.info('ncDomain::nonconformanceListDto', dto);
    // }

    // //mob 7/14/16 #32597
    // get fromWOStatus() {
    //     let val = this.getNcData()['fromWOStatus'];
    //     if (!val) {
    //         this.addNcData({ fromWOStatus: false });
    //         val = this.getNcData()['fromWOStatus'];
    //     }
    //     return val;
    // }

    // //mob 7/14/16 #32597
    // setFromWOStatus(woStatus) {
    //     this.addNcData({ fromWOStatus: false });
    //     this.addNcData({ fromWOStatus: woStatus });
    //     $log.info('ncDomain::fromWOStatus', woStatus);
    // }

    // dumpToLog() {
    //     $log.info('ncDomain', NC.get(this));
    // }
    static factory () {
        return new WoListDomain();
    }
}

export default WoListDomain
