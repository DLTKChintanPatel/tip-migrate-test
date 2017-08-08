'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceInspectionDomain {
    constructor(){
        AP.set(this,{});
        this.siResults = [];
        this.siAuth = {};
        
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
  
    static factory () {
        return new SourceInspectionDomain();
    }
}

export default SourceInspectionDomain;
