// LINT_TAG 5E2FDFD8BB961180E5C2528B1B7809C610A808A9BF91CE7F5B5A49F9271A21EF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpMaster;
import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class IpSampLevelSaveUpdateRequestDTO extends BaseRequestDTO {
    private List<IpSampLevel> ipSampLevelList;
    private IpMaster ipMaster;
    private boolean isCreating;
    private boolean isDeleting;
    private boolean isReactivating;
    private boolean userAcceptedWarnings;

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

    public boolean getIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean getIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean getIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public boolean getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(boolean userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }
}
