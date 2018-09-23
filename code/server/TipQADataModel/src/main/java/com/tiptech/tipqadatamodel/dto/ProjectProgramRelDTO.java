// LINT_TAG D8839E4A1E3C401AA46EB3ECA2021A0697F4122C04A283DE596DF054E03531F7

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
