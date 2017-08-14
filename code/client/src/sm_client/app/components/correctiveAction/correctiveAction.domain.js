'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionDomain {
    constructor(){
        AP.set(this,{});
         this.caResults = {};
         this.caRecords = {};
    }

    clear() {
        AP.set(this, {});
        this.setCAList({});
        this.setDomainData({});
    }

    dumpToLog(){
        $log.info('apDomain ',AP.get(this));
    }

    setCAList(caList) {
        this.caResults = caList;
    } 

    getCAList(){
        return this.caResults;
    }

    setDomainData(result){
        this.caRecords = result;
    }

    setCaType(caType) {
        this.caRecords.caTypes = caType;
    }

    getDomainData(){
        return this.caRecords;
    }

    setCaRecord(caRecord){
        this.caRecords.caResults = caRecord;
    }

    getCaRecord(){
        return this.caRecords.caResults;
    }

    static factory () {
        return new CorrectiveActionDomain();
    }
}

export default CorrectiveActionDomain;