'use strict';

import BaseDto from './baseDto';

class BaseNonconformanceDto extends BaseDto {
    constructor() {
        super();

        this.businessUnit = null;
        this.customerNumber = null;
        this.loginId = null;
        this.lotControlled = null;
        this.modLinkFrom = null;
        this.modLinkSn = null;
        this.ncBuyer = null;
        this.ncCommodity = null;
        this.ncContract = null;
        this.ncDrawNum = null;
        this.ncDrawRev = null;
        this.ncFactoryCode = null;
        this.ncLocation = null;
        this.ncLotQty = null;
        this.ncnumber = null;
        this.ncPartCriticality = null;
        this.ncPn = null;
        this.ncPnCost = null;
        this.ncPnRev = null;
        this.ncPriority = null;
        this.ncProgramcode = null;
        this.ncProject = null;
        this.ncQtyInsp = null;
        this.ncQtyNc = null;
        this.ncsn = null;
        this.ncStatus = null;
        this.ncSummary = null;
        this.ncSupPn = null;
        this.ncType = null;
        this.ncTypeRev = null;
        this.ncWhoResp = null;
        this.operationCode = null;
        this.revision = null;
        this.seralized = null;
        this.stepOrder = null;
        this.stepOrderSub = null;
        this.whoModified = null;
        this.workCenter = null;
        this.workOrder = null;
        this.ncDateCreat = null;
        this.ncDateCreatDisplay = null;
    }
}

export default BaseNonconformanceDto;
