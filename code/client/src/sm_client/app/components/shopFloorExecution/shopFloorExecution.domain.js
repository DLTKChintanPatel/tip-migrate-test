'use strict';
import $log from 'hlog';

const SFE = new WeakMap();
class ShopFloorExecutionDomain {
    constructor(){
        SFE.set(this,{});
    }


    static factory () {
        return new ShopFloorExecutionDomain();
    }
}

export default ShopFloorExecutionDomain;