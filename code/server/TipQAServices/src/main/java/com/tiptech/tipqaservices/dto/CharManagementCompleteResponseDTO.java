// LINT_TAG 288A998AB8DEE002A57EC6FF647DE857C5BA99A5178B9D54F977F2826C0AE8F3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;

import java.util.List;

public class CharManagementCompleteResponseDTO extends CharManagementSaveRequestDTO {
    List <RiCriteria> riCriteriaList;
    List<IpCriteria> ipCriteriaList;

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
}
