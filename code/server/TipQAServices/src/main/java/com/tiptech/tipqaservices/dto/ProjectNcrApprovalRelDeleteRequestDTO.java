// LINT_TAG 7A49069A1D49C7E80D7319135BF994AE0F82122C72B365CB8DC8D6F4DB55B7F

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
