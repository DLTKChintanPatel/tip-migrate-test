'use strict';

import BaseDto from './baseDto';

class NonconformanceTaskLoadResponseDto extends BaseDto{
    constructor() {
        this.expiredSkillLevels = []; // List<String>
        this.taskPlanData = []; // List<TaskPlanDataDTO>
        this.approvalGroups = []; // List<String>
    }
}

export default NonconformanceTaskLoadResponseDto;
