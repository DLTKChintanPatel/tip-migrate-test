'use strict';

import BaseDto from './baseDto';

class NonconformanceTaskSaveRequestDto extends BaseDto{
    constructor() {
        super();
        this.tpsn = null;
        this.ncsn = null;
        this.ncTaskPlanPk = null;
        this.businessUnit = null;
        this.resultsText = null;
        this.updateDateCompleted = null;
        this.updateDateInspected = null;
        this.isResultTextRevised = null;
        this.revision = null;
        this.taskComplete = null;
        this.completedBy = null;
        this.inspectComplete = null;
        this.inspectedBy = null;
    }
}

export default NonconformanceTaskSaveRequestDto;
