// LINT_TAG 549649F1E3D6D63BD5040B855EE2E66C41645A34C4CB5A294E7A74BC24142360
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CopyGtCalCritsRequestDTO extends BaseRequestDTO {
    private List<GtCalCritValidateDTO> criteriaList;
    private String toolNum;

    public List<GtCalCritValidateDTO> getCriteriaList() {
        return criteriaList;
    }

    public void setCriteriaList(List<GtCalCritValidateDTO> criteriaList) {
        this.criteriaList = criteriaList;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
}
