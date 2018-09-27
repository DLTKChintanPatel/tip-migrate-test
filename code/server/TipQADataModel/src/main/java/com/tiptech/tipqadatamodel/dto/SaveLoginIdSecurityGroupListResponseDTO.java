// LINT_TAG B12DC9DDA3D52A9C8B9DD00962FAE1D5233BF3D596BC3A20C1E9B867432EE076
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SaveLoginIdSecurityGroupListResponseDTO extends BaseDTO{
    private List<SaveLoginIdSecurityGroupDTO> insertedSecurityGroups;
    private List<SaveLoginIdSecurityGroupDTO> updatedSecurityGroups;

    public SaveLoginIdSecurityGroupListResponseDTO() {
    }

    public List<SaveLoginIdSecurityGroupDTO> getInsertedSecurityGroups() {
        return insertedSecurityGroups;
    }

    public void setInsertedSecurityGroups(List<SaveLoginIdSecurityGroupDTO> insertedSecurityGroups) {
        this.insertedSecurityGroups = insertedSecurityGroups;
    }

    public List<SaveLoginIdSecurityGroupDTO> getUpdatedSecurityGroups() {
        return updatedSecurityGroups;
    }

    public void setUpdatedSecurityGroups(List<SaveLoginIdSecurityGroupDTO> updatedSecurityGroups) {
        this.updatedSecurityGroups = updatedSecurityGroups;
    }

}
