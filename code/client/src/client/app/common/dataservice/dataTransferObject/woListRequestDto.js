'use strict';

class WoListRequestDto {
    constructor() {

        this.partNumber = null;
        this.workOrder = null;
        this.workCenter = null;
        this.currentOperation = null;
        this.lastOperation = null;
        this.dateReleased = null;
        this.factoryCode = null;
        this.warehouse = null;
        this.serialNumber = null;
        this.workOrderStatus = null;
        this.maxRecordCount = null;
        this.businessUnit = null;
        this.masterBusinessUnit = null;

    }
}

export default WoListRequestDto;
