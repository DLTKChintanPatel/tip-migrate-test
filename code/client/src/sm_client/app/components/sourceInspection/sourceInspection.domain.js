'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceInspectionDomain {
    constructor(){
        AP.set(this,{});
        this.siResults = [];
        this.siAuth = {};
        this.vendorDetail = {};
        this.siPoRecord = {};
        this.siPartRecord = {};
        this.siConfig = {};
        this.siInitData = {};
        this.siCritData = {};
        
    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ',AP.get(this));
    }
    setSIAuth(riPwadmin){
        this.siAuth = riPwadmin;
    }

    getSIAuth(){
        return this.siAuth;
    }

    setSIList(siList) {
        this.siResults = siList;
    } 

    getSIList(){
        return this.siResults;
    }

    setVendorDetail(Vendor) {
        this.vendorDetail = Vendor;
    } 

    getVendorDetail(){
        return this.vendorDetail;
    }
    
    setPORecord(poRecord) {
        this.siPoRecord = poRecord;
    } 

    getPORecord(){
        return this.siPoRecord;
    }
    
    setPartRecord(partRecord) {
        this.siPartRecord = partRecord;
    } 

    getPartRecord(){
        return this.siPartRecord;
    }

    setSiConfig(siConfigData){
         this.siConfig = siConfigData;
    }

    getSiConfig(){
        return this.siConfig;
    }

    setDomainData(initData){
        this.siInitData = initData;
    }

    getDomainData(){
        return this.siInitData;
    }

    setResultData(critdata){
        this.siCritData = critdata;
    }

    getResultData(){
        return this.siCritData;
    }

    static factory () {
        return new SourceInspectionDomain();
    }
}

export default SourceInspectionDomain;
