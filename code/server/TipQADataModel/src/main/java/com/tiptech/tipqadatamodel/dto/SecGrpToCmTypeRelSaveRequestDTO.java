// LINT_TAG 3D25D4DABDB7A83A0B75957CACB4B3EC40FD530C5E4F3472D565CB79CB958D92
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToCmType;

import java.util.List;

public class SecGrpToCmTypeRelSaveRequestDTO extends BaseRequestDTO {
    private String securityGroup;
    private List<GSecToCmType> secGrpToCmTypeRelList;
    private boolean isDeleting;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public List<GSecToCmType> getSecGrpToCmTypeRelList() {
        return secGrpToCmTypeRelList;
    }

    public void setSecGrpToCmTypeRelList(List<GSecToCmType> secGrpToCmTypeRelList) {
        this.secGrpToCmTypeRelList = secGrpToCmTypeRelList;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean deleting) {
        isDeleting = deleting;
    }
}
