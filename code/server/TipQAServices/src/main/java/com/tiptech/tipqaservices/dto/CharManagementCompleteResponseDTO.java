// LINT_TAG 8D0CE7EA6BA193D66DB8ED3ECEBA47A3883C9E391E6CD6CCE1ECEDBF17ACB190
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
