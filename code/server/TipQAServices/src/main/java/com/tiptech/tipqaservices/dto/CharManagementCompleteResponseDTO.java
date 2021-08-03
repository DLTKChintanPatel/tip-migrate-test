// LINT_TAG 65F9BC13DB2D5B043BB16C8569A384C714505A3BACA100743EE524BAE2F2AA7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;

import java.util.List;
import java.util.Map;

public class CharManagementCompleteResponseDTO extends CharManagementSaveRequestDTO {
    private List <RiCriteria> riCriteriaList;
    private List<IpCriteria> ipCriteriaList;
    private Long failedBubbleNo;
    private Map<String, Long> criteriaToBubbleMap;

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

    public Map<String, Long> getCriteriaToBubbleMap() {
        return criteriaToBubbleMap;
    }

    public void setCriteriaToBubbleMap(Map<String, Long> criteriaToBubbleMap) {
        this.criteriaToBubbleMap = criteriaToBubbleMap;
    }
}
