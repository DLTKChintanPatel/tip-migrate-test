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
        this.caTransactionsData = [];
        this.ncLineRecordsData = [];
        this.supplierQualitativeRecords = [];
        this.settings = {};
        this.riDelivery = {};
        this.riQuality = {};
        this.poDelivery = {};
        this.caRate = {};
        this.ncRate = {};
        this.qualitativeRate = 0;

        this.month1Matrix = {};
        this.month3Matrix = {};
        this.month6Matrix = {};
        this.month12Matrix = {};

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

    getMonthlyResultsData() {
        return this.monthlyResultsData;
    }

    static factory () {
        return new ProcessMonthlyResultsDomain();
    }
}

export default ProcessMonthlyResultsDomain;