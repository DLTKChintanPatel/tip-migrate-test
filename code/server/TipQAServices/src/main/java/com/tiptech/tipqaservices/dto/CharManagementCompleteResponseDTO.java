// LINT_TAG 5467C391CB54122867F3C13898453F86FDC2957CD430AB972CF6267CB25FFE3B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CharManagementCompleteResponseDTO extends BaseDTO {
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
