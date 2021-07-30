// LINT_TAG DCE5B305357D5ACFFF7B6E7C3F4EE8E1641B79F37345062BCEE21F14B5BB5A4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToApqType;
import com.tiptech.tipqadatamodel.domain.GSecToRskType;

import java.util.List;

public class SecGrpToRskTypeRelSaveRequestDTO extends BaseRequestDTO {
    private String securityGroup;
    private List<GSecToRskType> secGrpToRskTypeRelList;
    private boolean isDeleting;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public List<GSecToRskType> getSecGrpToRskTypeRelList() {
        return secGrpToRskTypeRelList;
    }

    public void setSecGrpToRskTypeRelList(List<GSecToRskType> secGrpToRskTypeRelList) {
        this.secGrpToRskTypeRelList = secGrpToRskTypeRelList;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean deleting) {
        isDeleting = deleting;
    }
}
