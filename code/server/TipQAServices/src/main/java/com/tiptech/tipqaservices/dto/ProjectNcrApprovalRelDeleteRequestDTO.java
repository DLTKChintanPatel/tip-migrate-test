// LINT_TAG F2603641CD6CC80FFA43957D126358F8A98DA8A6B88715EDA1FDB95F46CF4966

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
