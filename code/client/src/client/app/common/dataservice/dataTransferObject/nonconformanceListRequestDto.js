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
    }
}

export default NonconformanceListRequestDto;
