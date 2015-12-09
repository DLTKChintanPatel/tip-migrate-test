//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import java.util.List;

public class NonconformanceTaskResponseDTO extends BaseDTO{
    
    private List<TaskPlanDataDTO> taskPlanData;

    public List<TaskPlanDataDTO> getTaskPlanData() {
        return taskPlanData;
    }

    public void setTaskPlanData(List<TaskPlanDataDTO> taskPlanData) {
        this.taskPlanData = taskPlanData;
    }
}
