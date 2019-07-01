// LINT_TAG 6C55389C5A0CF674835B0AEBEF90984BA01EBD2D61F88C54D80A9F293DE169E9

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class CaTaskPlanCaCodeTemplateSaveRequestDTO {
    private List<CaTaskPlanTemplateLowerDTO> taskPlanTemplateLowerData;
    private long templateUlsn;
    private long oldRecordKey;
    private String businessUnit;

    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateLowerData() {
        return taskPlanTemplateLowerData;
    }

    public void setTaskPlanTemplateLowerData(List<CaTaskPlanTemplateLowerDTO> taskPlanTemplateLowerData) {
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    

}
