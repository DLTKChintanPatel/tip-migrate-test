// LINT_TAG 2232E3AF1D849E9D5BD12B6C4311F04E94B544F532CFBEC84DBE2CCD7D80AAC5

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
