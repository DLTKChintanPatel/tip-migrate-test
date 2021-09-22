// LINT_TAG AED30CC0B3A591F72939F8D66628ABA3C1C3596493CE7E1769BC6EDF7BD4379E
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class SecGrpToCmTypeRelResponseDTO extends BaseDTO {
    private List<SecGrpToCmTypeRelDTO> securityGrpToCmTypeRelList;

    public List<SecGrpToCmTypeRelDTO> getSecurityGrpToCmTypeRelList() {
        return securityGrpToCmTypeRelList;
    }

    public void setSecurityGrpToCmTypeRelList(List<SecGrpToCmTypeRelDTO> securityGrpToCmTypeRelList) {
        this.securityGrpToCmTypeRelList = securityGrpToCmTypeRelList;
    }
}
