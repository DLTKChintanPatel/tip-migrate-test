/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProject;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormProjectListResponseDTO extends BaseDTO{
    
    private List<GProject> projectList;

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    private Long totalCount;
    public List<GProject> getProjectList() {
        return projectList;
    }

    public void setProjectList(List<GProject> projectList) {
        this.projectList = projectList;
    }

}
