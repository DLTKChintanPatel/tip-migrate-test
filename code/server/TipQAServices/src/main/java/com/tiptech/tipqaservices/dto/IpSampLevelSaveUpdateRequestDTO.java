// LINT_TAG 7437341A71A04098DF2A5745EE0D6DB5C28C5A9812FE9D90FAED064CE6512CC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpMaster;
import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class IpSampLevelSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<IpSampLevel> ipSampLevelList;
    private IpMaster ipMaster;
    private boolean isCreating;

    public List<IpSampLevel> getIpSampLevelList() {
        return ipSampLevelList;
    }

    public void setIpSampLevelList(List<IpSampLevel> ipSampLevelList) {
        this.ipSampLevelList = ipSampLevelList;
    }

    public IpMaster getIpMaster() {
        return ipMaster;
    }

    public void setIpMaster(IpMaster ipMaster) {
        this.ipMaster = ipMaster;
    }

    public boolean isCreating() {
        return isCreating;
    }

    public void setCreating(boolean creating) {
        isCreating = creating;
    }
}
