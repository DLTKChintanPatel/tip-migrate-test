// LINT_TAG A4A97EB3F3E36EBF4BEDF27471F3C656EA036422BB9A51E0038D3529CBE522D2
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
