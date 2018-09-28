// LINT_TAG A812CAC8F48B42A8626C2F40FDFF7553935CE4908AE13EAF21125FDD75875EE2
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
