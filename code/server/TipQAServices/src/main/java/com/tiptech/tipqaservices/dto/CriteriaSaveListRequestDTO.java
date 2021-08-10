// LINT_TAG B8D3222FD48FF85D7262DA2E6318CEA898486DE049623C5AA035C51F480C8B85
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CriteriaSaveListRequestDTO extends BaseRequestDTO {
    private List<IpCriteria> ipCriteriaList;
    private List<RiCriteria> riCriteriaList;

    public List<IpCriteria> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<IpCriteria> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }

    public List<RiCriteria> getRiCriteriaList() {
        return riCriteriaList;
    }

    public void setRiCriteriaList(List<RiCriteria> riCriteriaList) {
        this.riCriteriaList = riCriteriaList;
    }
}
