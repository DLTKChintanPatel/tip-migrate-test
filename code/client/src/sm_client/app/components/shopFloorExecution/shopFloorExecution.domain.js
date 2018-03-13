'use strict';
import $log from 'hlog';

const SFE = new WeakMap();
class ShopFloorExecutionDomain {
    constructor(){
        SFE.set(this,{});

        this.infoTI = {
            "queryType" : 'TIQuery',
            "query" : 'getTraceableItemList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerTI",
            "gridConfig" : {},
            "gridData" : []
        }
    
        this.infoWO = {
            "queryType" : 'WOQuery',
            "query" : 'getSFEWorkOrderList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerWO",
            "gridConfig" : {},
            "gridData" : []
        }

        this.current = this.infoWO;
    }

    getQueryType() {
        return this.current.queryType;
    }

    setQueryType(qt) {
        if ( qt == "WOQuery" ) {
            this.current = this.infoWO;
        } else {
            this.current = this.infoTI;
        }
    }

    static factory () {
        return new ShopFloorExecutionDomain();
    }
}

export default ShopFloorExecutionDomain;