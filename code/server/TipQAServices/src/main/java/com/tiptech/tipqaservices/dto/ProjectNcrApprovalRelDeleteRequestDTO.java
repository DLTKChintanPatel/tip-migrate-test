// LINT_TAG D2F2E90962FD2399AAE135B4A37DE6C87C1ADD267BC0CFB31FF39592D9D79A68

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
