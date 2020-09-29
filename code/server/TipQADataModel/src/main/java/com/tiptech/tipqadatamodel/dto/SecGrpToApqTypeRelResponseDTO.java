// LINT_TAG 8A44CFD29B107A63700CA6652F0A95229220F3C9BCB96D3174210C50EBDDB8FF
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SecGrpToApqTypeRelResponseDTO extends BaseDTO {
    private List<SecGrpToApqTypeRelDTO> securityGrpToApqTypeRelList;

    public List<SecGrpToApqTypeRelDTO> getSecurityGrpToApqTypeRelList() {
        return securityGrpToApqTypeRelList;
    }

    public void setSecurityGrpToApqTypeRelList(List<SecGrpToApqTypeRelDTO> securityGrpToApqTypeRelList) {
        this.securityGrpToApqTypeRelList = securityGrpToApqTypeRelList;
    }
}
