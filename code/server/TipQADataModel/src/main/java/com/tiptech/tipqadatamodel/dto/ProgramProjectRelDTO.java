// LINT_TAG 76018702C6BCDC37A4AC602F8EDECC1831BAF8FCABC8118EA98695A5D0A9EB3B

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class ProgramProjectRelDTO {
    
     private long GProgramProjectRelPk;
     private String programCode;
     private String project;
     private String projectDesc;
     private String businessUnit;
     private String origBusinessUnit;

    public long getGProgramProjectRelPk() {
        return GProgramProjectRelPk;
    }

    public void setGProgramProjectRelPk(long GProgramProjectRelPk) {
        this.GProgramProjectRelPk = GProgramProjectRelPk;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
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
