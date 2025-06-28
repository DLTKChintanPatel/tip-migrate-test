// LINT_TAG 10912A8AF400CBBE494FBA5E9DF74EC7151A3543E8D4FA6434E5F94F0FACBA6C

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
    private Boolean queryLbu = false;


    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateLowerData() {
        return taskPlanTemplateLowerData;
    }

    public void setTaskPlanTemplateLowerData(List<CaTaskPlanTemplateLowerDTO> taskPlanTemplateLowerData) {
        this.taskPlanTemplateLowerData = taskPlanTemplateLowerData;
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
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
