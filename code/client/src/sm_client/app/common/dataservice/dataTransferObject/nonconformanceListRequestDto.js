'use strict';

class NonconformanceListRequestDto {
    constructor() {
        this.businessUnit = null;
        this.masterBusinessUnit = null;
        this.orderNum = null;
        this.operation = null;
        this.stepOrder = null;
        this.subStepOrder = null;
        this.partNum = null;
        this.serialsList = [];
        this.atRework = null;
        serialNumber = null;
        this.ipsn = null; //mwi 6/6/2016 #31965
    }
}

export default NonconformanceListRequestDto;
