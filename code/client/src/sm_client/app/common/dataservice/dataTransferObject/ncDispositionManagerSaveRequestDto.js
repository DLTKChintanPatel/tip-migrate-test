'use strict';

import BaseDto from './baseDto';

class NcDispositionManagerSaveRequestDto extends BaseDto{
    constructor() {
        super();
        this.ncsn = null;
        this.ncLetter = null;
        this.lineNumber = 0;
        this.ncLine = null;
        this.businessUnit = null;
        this.disposition = null;
        this.taskCode = null;
        this.actionComplete = null;
        this.actionCompletedBy = null;
        this.dateActionCompleted = null;
        this.inspectionComplete = null;
        this.inspectedBy = null;
        this.dateInspected = null;
        this.revision = 0;
        this.attachmentGrpActionNeeded = 0;
        this.attachmentGrpActionTaken = 0;
        this.whoModified = null;
        this.ncDispManagerPk = null;
        this.actionNeededText = null;
        this.actionTakenText = null;
        this.updateDateActionCompleted = null;
        this.updateDateInspected = null;
        this.modifyDateActionCompleted = null;
        this.modifyDateInspected = null;
        this.isActionNeededTextRevised = null;
        this.isActionTakenTextRevised = null;
        this.actionNeededMtsn = null;
        this.actionTakenMtsn = null;
    }
}

export default NcDispositionManagerSaveRequestDto;
