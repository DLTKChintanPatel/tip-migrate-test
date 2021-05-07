// LINT_TAG 8A44CFD29B107A63700CA6652F0A95229220F3C9BCB96D3174210C50EBDDB8FF
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SecGrpToRskTypeRelResponseDTO extends BaseDTO {
    private List<SecGrpToRskTypeRelDTO> securityGrpToRskTypeRelList;

    public List<SecGrpToRskTypeRelDTO> getSecurityGrpToRskTypeRelList() {
        return securityGrpToRskTypeRelList;
    }

    public void setSecurityGrpToRskTypeRelList(List<SecGrpToRskTypeRelDTO> securityGrpToRskTypeRelList) {
        this.securityGrpToRskTypeRelList = securityGrpToRskTypeRelList;
    }
}
