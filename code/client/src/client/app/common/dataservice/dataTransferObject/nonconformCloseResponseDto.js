'use strict';

import BaseDto from './baseDto';

class NonconformCloseResponseDto extends BaseDto {
    constructor() {
        super();

        this.allowDocumentCreation = null;
        this.allowEditKeyTaskData = null;
        this.allowTaskPlanWoSkill = null;
        this.allowProcWcl = null;
        this.alwReassign = null;
        this.businessUnit = null;
        this.dateModified = null;
        this.escsn = null;
        this.highestLetter = null;
        this.lastEscLoginid = null;
        this.modLinkFrom = null;
        this.modLInkSN = null;
        this.ncCommodity = null;
        this.ncDeptResp = null;
        this.ncFactoryCode = null;
        this.ncInspector = null;
        this.ncLineLetters = null; // private List<NCLetterDTO>
        this.ncLocation = null;
        this.ncLotControlled = null;
        this.ncLotQty = null;
        this.ncnumber = null;
        this.ncPartCriticality = null;
        this.ncPn = null;
        this.ncProgramcode = null;
        this.ncQtyInsp = null;
        this.ncQtyNc = null;
        this.ncsn = null;
        this.ncStatus = null;
        this.ncSummary = null;
        this.ncType = null; //private NCTypeDTO
        this.ncWhoResp = null;
        this.nextEscDate = null;
        this.nonconformPk = null;
        this.operationCode = null;
        this.revision = null;
        this.secApprGroups = null; // private List<String>
        this.serialNumbers = null; // private List<String>
        this.stepOrder = null;
        this.stepOrderSub = null;
        this.taskPlanComplete = null;
        this.whoModified = null;
        this.workOrder = null;
    }
}
