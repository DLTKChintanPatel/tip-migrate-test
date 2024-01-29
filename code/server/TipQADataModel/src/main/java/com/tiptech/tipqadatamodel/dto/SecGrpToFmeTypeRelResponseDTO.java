// LINT_TAG AF1FB933CE9AC71A07071EF668B491A033AC2D6F5A109352C2BB2AA4DD0CAE5F
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SecGrpToFmeTypeRelResponseDTO extends BaseDTO {
    private List<SecGrpToFmeTypeRelDTO> securityGrpToFmeTypeRelList;

    public List<SecGrpToFmeTypeRelDTO> getSecurityGrpToFmeTypeRelList() {
        return securityGrpToFmeTypeRelList;
    }

    public void setSecurityGrpToFmeTypeRelList(List<SecGrpToFmeTypeRelDTO> securityGrpToFmeTypeRelList) {
        this.securityGrpToFmeTypeRelList = securityGrpToFmeTypeRelList;
    }
}
