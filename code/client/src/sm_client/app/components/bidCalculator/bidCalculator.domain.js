'use strict';
import $log from 'hlog';

const BC = new WeakMap();
class BidCalculatorDomain {
    constructor(){
        BC.set(this,{});
    }

    dumpToLog(){
        
        $log.info('ncDomain ',BC.get(this));
    }

    static factory () {
        return new BidCalculatorDomain();
    }
}

export default BidCalculatorDomain;