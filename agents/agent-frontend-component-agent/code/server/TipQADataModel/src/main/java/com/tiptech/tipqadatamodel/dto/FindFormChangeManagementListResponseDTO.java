// LINT_TAG 8EC5B3C9AF0E8719D16754FB0E6591E768F3D5E76069955693311AA696E51885
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class FindFormChangeManagementListResponseDTO extends BaseDTO {
    private List<FindFormChangeManagementResponseDTO> changeManagementList;

    public List<FindFormChangeManagementResponseDTO> getChangeManagementList() {
        return changeManagementList;
    }

    public void setChangeManagementList(List<FindFormChangeManagementResponseDTO> changeManagementList) {
        this.changeManagementList = changeManagementList;
    }
}
