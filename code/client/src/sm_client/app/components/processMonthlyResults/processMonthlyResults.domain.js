'use strict';
import $log from 'hlog';

const PMR = new WeakMap();
class ProcessMonthlyResultsDomain {
    constructor(){
        PMR.set(this,{});
        this.monthlyResultsData = {};
        this.receivingDeliveryGridData = [];
        this.receivingQualityData = [];
        this.poDeliveriesData = [];
        this.settings = {};
        this.riDelivery = {};
        this.riQuality = {};
        this.poDelivery = {};
    }

    dumpToLog(){
       $log.info('processMonthlyResultsDomain ',PMR.get(this));
    }

    clear() {
        PMR.set(this, {});
        this.monthlyResultsData = {};
    }

    setMonthlyResultsData(result){
        this.monthlyResultsData = result;
    }

    getMonthlyResultsData(){
        return this.monthyResultsData;
    }

    static factory () {
        return new ProcessMonthlyResultsDomain();
    }
}

export default ProcessMonthlyResultsDomain;