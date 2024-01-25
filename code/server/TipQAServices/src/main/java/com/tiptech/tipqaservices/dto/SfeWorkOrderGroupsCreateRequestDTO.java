// LINT_TAG 6D2D685296F1CC4913AADF03E93415818F832A794881AACD4905C895C2F799EF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeGroupCreateDTO;

import java.util.List;

public class SfeWorkOrderGroupsCreateRequestDTO extends BaseRequestDTO {
    private String groupNumber;
    private List<SfeGroupCreateDTO> groupCreateInfoList;
    
    public List<SfeGroupCreateDTO> getGroupCreateInfoList() {
        return groupCreateInfoList;
    }

    public void setGroupCreateInfoList(List<SfeGroupCreateDTO> groupCreateInfoList) {
        this.groupCreateInfoList = groupCreateInfoList;
    }
    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }


}
