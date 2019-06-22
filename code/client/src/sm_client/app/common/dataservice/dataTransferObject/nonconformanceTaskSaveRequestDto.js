'use strict';

import BaseDto from './baseDto';

class NonconformanceTaskSaveRequestDto extends BaseDto{
    constructor() {
        super();
        this.businessUnit = null;
        this.completedBy = null;
        this.inspectComplete = null;
        this.inspectedBy = null;
        this.isResultTextRevised = null;
        this.ncsn = null;
        this.ncTaskPlanPk = null;
        this.resultsText = null;
        this.taskComplete = null;
        this.tpsn = null;
        this.updateDateCompleted = null;
        this.updateDateInspected = null;
        this.attachGrpResult = 0;
        this.modifyDateCompleted = null;
        this.modifyDateInspected = null;
        this.loginId = null;
    }
}

export default NonconformanceTaskSaveRequestDto;
