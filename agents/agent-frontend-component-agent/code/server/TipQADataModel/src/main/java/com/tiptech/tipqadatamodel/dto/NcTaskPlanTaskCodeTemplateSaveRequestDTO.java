
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class NcTaskPlanTaskCodeTemplateSaveRequestDTO {
    private List<TaskPlanTemplateLowerDTO> taskPlanTemplateLowerData;
    private long templateUlsn;
    private long oldRecordKey;

    public List<TaskPlanTemplateLowerDTO> getTaskPlanTemplateLowerData() {
        return taskPlanTemplateLowerData;
    }

    public void setTaskPlanTemplateLowerData(List<TaskPlanTemplateLowerDTO> taskPlanTemplateLowerData) {
        this.taskPlanTemplateLowerData = taskPlanTemplateLowerData;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }

}
