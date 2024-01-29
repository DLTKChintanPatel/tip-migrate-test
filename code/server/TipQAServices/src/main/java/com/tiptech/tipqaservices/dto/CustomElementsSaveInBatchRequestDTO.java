// LINT_TAG 569191C10A2E38A25F945F69C147D52B6DA839DCBFC214EC5489273731B87068
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CustomElementsSaveInBatchRequestDTO extends BaseRequestDTO {
    private List<CustomElementSaveRequestDto> requestDtos;
    private List<SfeWorkOrderGroups> groupsToUpdate;

    public List<CustomElementSaveRequestDto> getRequestDtos() {
        return requestDtos;
    }

    public void setRequestDtos(List<CustomElementSaveRequestDto> requestDtos) {
        this.requestDtos = requestDtos;
    }

    public List<SfeWorkOrderGroups> getGroupsToUpdate() {
        return groupsToUpdate;
    }

    public void setGroupsToUpdate(List<SfeWorkOrderGroups> groupsToUpdate) {
        this.groupsToUpdate = groupsToUpdate;
    }

}
