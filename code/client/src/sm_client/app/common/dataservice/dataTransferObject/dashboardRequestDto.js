'use strict';

class DashboardRequestDto {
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
        this.projectAccess = null;
        this.activateProjAccs = null;
        this.sigNumOfPrjCh = null;
        this.inclNullProjects = null;
        this.loginId = null;
    }
}

export default DashboardRequestDto;
