// LINT_TAG 983C5C4F200A5651ADF2A02D1B62198653E068B993870F3AA84C1C08374058E9
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToFmeType;

import java.util.List;

public class SecGrpToFmeTypeRelSaveRequestDTO extends BaseRequestDTO {
    private String securityGroup;
    private List<GSecToFmeType> secGrpToFmeTypeRelList;
    private boolean isDeleting;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public List<GSecToFmeType> getSecGrpToFmeTypeRelList() {
        return secGrpToFmeTypeRelList;
    }

    public void setSecGrpToFmeTypeRelList(List<GSecToFmeType> secGrpToFmeTypeRelList) {
        this.secGrpToFmeTypeRelList = secGrpToFmeTypeRelList;
    }

    public boolean isIsDeleting() {
        return this.isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
