// LINT_TAG F14CAF2A8317D9D99BDF937F634BAF4419C8E4CD44E4FD9E749D832A46EB5343
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class TCMInventoryStatusListResponseDTO extends BaseDTO {
    
    List<TCMInventoryStatus> tcmInventoryStatusList;

    public List<TCMInventoryStatus> getTcmInventoryStatusList() {
        return tcmInventoryStatusList;
    }

    public void setTcmInventoryStatusList(List<TCMInventoryStatus> tcmInventoryStatusList) {
        this.tcmInventoryStatusList = tcmInventoryStatusList;
    }
}
