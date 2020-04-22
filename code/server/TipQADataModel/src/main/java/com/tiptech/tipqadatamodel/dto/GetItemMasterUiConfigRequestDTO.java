// LINT_TAG 97F2DBE0C665A5CC149B192C30798030C25E836A975704AA2CA1DC7ECBEA3BE
package com.tiptech.tipqadatamodel.dto;

public class GetItemMasterUiConfigRequestDTO extends BaseRequestDTO {
    private String securityGroup;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
}
