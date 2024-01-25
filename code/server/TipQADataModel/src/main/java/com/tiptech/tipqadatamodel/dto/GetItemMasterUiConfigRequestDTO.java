// LINT_TAG 458AF08170A439E34A0DBADF11C5054C697377B980A64BF76DA2B19F04EFE0B2
package com.tiptech.tipqadatamodel.dto;

public class GetItemMasterUiConfigRequestDTO extends BaseDTO {
    private String securityGroup;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
}
