// LINT_TAG E7CE0E05AD2FC392083286E1D6B022B6E5FEC00800350E5C7C44D245773CEBC3
package com.tiptech.tipqaservices.dto;

public class SetDefaultLoginIdSupplierAccessRequestDTO {
    private String loginId;
    private long acIdSupplierRelPk;

    public long getAcIdSupplierRelPk() {
        return acIdSupplierRelPk;
    }

    public void setAcIdSupplierRelPk(long acIdSupplierRelPk) {
        this.acIdSupplierRelPk = acIdSupplierRelPk;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
