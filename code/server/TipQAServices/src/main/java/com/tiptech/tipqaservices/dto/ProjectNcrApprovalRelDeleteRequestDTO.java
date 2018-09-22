// LINT_TAG 14279187500692B733D54DE41B4A03CC8187EE44DBA22892DEE2067016D45C81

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
