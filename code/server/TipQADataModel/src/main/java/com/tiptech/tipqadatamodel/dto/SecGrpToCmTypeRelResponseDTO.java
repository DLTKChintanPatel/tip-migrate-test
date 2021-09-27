// LINT_TAG 603E524EC6EFDC1C3070160ACF25A17D9E9121AD1E2C7AF9AFE729F734D912A9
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
