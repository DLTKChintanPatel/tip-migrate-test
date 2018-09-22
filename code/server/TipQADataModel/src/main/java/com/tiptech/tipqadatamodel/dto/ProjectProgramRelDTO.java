// LINT_TAG BBF282D12CE5CAC8C1986CB2325A127B6D0A584C611FE27AE4363C5B8B6006B2

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ProjectProgramRelDTO {
    private long GProjectProgramRelPk;
    private String project;
    private String programCode;
    private String programDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getGProjectProgramRelPk() {
        return GProjectProgramRelPk;
    }

    public void setGProjectProgramRelPk(long GProjectProgramRelPk) {
        this.GProjectProgramRelPk = GProjectProgramRelPk;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramDesc() {
        return programDesc;
    }

    public void setProgramDesc(String programDesc) {
        this.programDesc = programDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

}
