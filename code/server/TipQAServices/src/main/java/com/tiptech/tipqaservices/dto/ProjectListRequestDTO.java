// LINT_TAG 2DAEF44065C18DDB4B6BF2936F78DC69D1AC9141AD69B5973E42B4E5CEE88AF2

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProjectListRequestDTO extends BaseRequestDTO{
    private String project;
    private String contract;
    private String priorityRating;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }
    
}
