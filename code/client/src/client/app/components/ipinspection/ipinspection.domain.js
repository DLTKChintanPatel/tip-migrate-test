/**
 * Created by cmorton on 12/14/15.
 */
'use strict';

class IpInspectionDomain {
    constructor(data){
        this.ispn = null;
        this.ispnStatus = null;
        this.lotQty = null;
        this.partNumber = null;
        this.partDesc = null;
        this.stepOrder = null;
        this.operationCode = null;
        this.commRefNum = null;
        this.partCriticalityCode = null;
        this.location = null;
        this.warehouse = null;
        this.programCode = null;
        this.workOrder = null;
        this.hostOrderNumber = null;
        this.drawingRev = null;
        this.typeCode = null;
        this.dateInsp = null;
        this.startedBy = null;
        this.factoryCode = null;
        this.reinspect = null;
    }

    isClosed(){
        return angular.isEqual(this.ispnStatus,'C');
    }


}

export default IpInspectionDomain;
