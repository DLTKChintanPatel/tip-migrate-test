// LINT_TAG EC79F2ABC760DFA6BB1AA450261DBF7E69E12533B7BACC1AF0D966A4E76E59E7

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProjectNcrApprovalRelDeleteRequestDTO extends BaseRequestDTO {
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
