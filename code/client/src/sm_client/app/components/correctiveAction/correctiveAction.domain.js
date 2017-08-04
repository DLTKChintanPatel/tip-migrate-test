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
        this.setCaRecord({});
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

    setCaRecord(result){
        this.caRecords = result;
    }

    setCaType(caType) {
        this.caRecords.caTypes = caType;
    }

    getCaRecord(){
        return this.caRecords;
    }

    static factory () {
        return new CorrectiveActionDomain();
    }
}

export default CorrectiveActionDomain;