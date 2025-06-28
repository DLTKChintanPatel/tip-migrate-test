// LINT_TAG 1B674EBD170CFFC402E107752C05A705E13107251DC577C71C5455BD517200E8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcLowerLevelListsForMassCompleteRequestDTO extends BaseRequestDTO {
    private List<Long> ulsnList;

    public List<Long> getUlsnList() {
        return ulsnList;
    }

    public void setUlsnList(List<Long> ulsnList) {
        this.ulsnList = ulsnList;
    }
}
