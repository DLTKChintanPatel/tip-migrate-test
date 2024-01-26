// LINT_TAG 1ED29B01CC67255FED76223A2B358C014CD2A8738D0ADED3221F56FADBDE406C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;

import java.util.List;

public class CharManagementCompleteResponseDTO extends CharManagementSaveRequestDTO {
    private List <RiCriteria> riCriteriaList;
    private List<IpCriteria> ipCriteriaList;
    private Long failedBubbleNo;

    public List<RiCriteria> getRiCriteriaList() {
        return riCriteriaList;
    }

    public void setRiCriteriaList(List<RiCriteria> riCriteriaList) {
        this.riCriteriaList = riCriteriaList;
    }

    public List<IpCriteria> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<IpCriteria> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }

    public Long getFailedBubbleNo() {
        return failedBubbleNo;
    }

    public void setFailedBubbleNo(Long failedBubbleNo) {
        this.failedBubbleNo = failedBubbleNo;
    }
}
