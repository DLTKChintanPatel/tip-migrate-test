// LINT_TAG 1FDE8239B17D7E5C53C1177A242B7B6FC24940EF1FF866E401EE9CEF4F15539E

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class ProjectNcrApprovalRelDeleteRequestDTO {
    private long ncProLogPk;
    private String ncProject;

    public long getNcProLogPk() {
        return ncProLogPk;
    }

    public void setNcProLogPk(long ncProLogPk) {
        this.ncProLogPk = ncProLogPk;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }
    
}
