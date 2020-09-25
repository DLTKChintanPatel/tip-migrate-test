// LINT_TAG DCE5B305357D5ACFFF7B6E7C3F4EE8E1641B79F37345062BCEE21F14B5BB5A4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSecToApqType;

import java.util.List;

public class SecGrpToApqTypeRelSaveRequestDTO extends BaseRequestDTO {
    private String securityGroup;
    private List<GSecToApqType> secGrpToApqTypeRelList;
    private boolean isDeleting;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public List<GSecToApqType> getSecGrpToApqTypeRelList() {
        return secGrpToApqTypeRelList;
    }

    public void setSecGrpToApqTypeRelList(List<GSecToApqType> secGrpToApqTypeRelList) {
        this.secGrpToApqTypeRelList = secGrpToApqTypeRelList;
    }

    public boolean isIsDeleting() {
        return this.isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
