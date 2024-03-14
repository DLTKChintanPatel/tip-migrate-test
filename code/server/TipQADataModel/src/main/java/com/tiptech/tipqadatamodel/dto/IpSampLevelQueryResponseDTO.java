// LINT_TAG 7ABCC3EF772FB0CFBB9653831AAAA63EF284BFF50F30C70C23958DD83834F0E4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpSampLevel;

import java.util.List;

public class IpSampLevelQueryResponseDTO extends BaseDTO{
    private List<IpSampLevel> ipSampLevelList;

    public List<IpSampLevel> getIpSampLevelList() {
        return ipSampLevelList;
    }

    public void setIpSampLevelList(List<IpSampLevel> ipSampLevelList) {
        this.ipSampLevelList = ipSampLevelList;
    }
}
