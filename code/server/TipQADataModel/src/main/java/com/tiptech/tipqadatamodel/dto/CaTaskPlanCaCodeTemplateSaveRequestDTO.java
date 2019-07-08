// LINT_TAG 5F5E32EEBF33C0142006AC62F66D3C45FA3623FE48460FD76EB905F130209F9D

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
