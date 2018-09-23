// LINT_TAG 1A08347AC3EC2D925CDA4D8CCD3E7AED5BA5AA072B487781AED1E3A897266455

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
