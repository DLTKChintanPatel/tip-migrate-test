// LINT_TAG DA976A1EC34099465C139D8E8FED1EB2E9CDCA9B8ED74B76F0605D8532B709B4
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
}
