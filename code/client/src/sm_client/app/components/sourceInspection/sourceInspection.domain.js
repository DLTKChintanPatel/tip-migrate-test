'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceInspectionDomain {
    constructor(){
        AP.set(this,{});
        this.siResults = [];
        this.siAuth = {};
        this.vendorDetail = {};
        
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
  
    static factory () {
        return new SourceInspectionDomain();
    }
}

export default SourceInspectionDomain;
