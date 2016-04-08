'use strict';

import BaseDto from './baseDto';

class NonconformanceTaskLoadResponseDto extends BaseDto{
    constructor() {
        this.skillLevels = []; // List<String>
        this.taskPlanData = []; // List<TaskPlanDataDTO>
        this.approvalGroups = []; // List<String>
    }
}

export default NonconformanceTaskLoadResponseDto;
