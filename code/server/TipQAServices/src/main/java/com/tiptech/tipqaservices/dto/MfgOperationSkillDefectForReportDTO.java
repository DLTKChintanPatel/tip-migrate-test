// LINT_TAG 5BBBC0C134F51EAEBC66E351A3828CF59B778CF18FF9828C4CAD5E80C3EE2249

package com.tiptech.tipqaservices.dto;


public class MfgOperationSkillDefectForReportDTO {
    private String code;
    private String description;
    private String businessUnit;

    public MfgOperationSkillDefectForReportDTO(String code, String description, String businessUnit) {
        this.code = code;
        this.description = description;
        this.businessUnit = businessUnit;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
