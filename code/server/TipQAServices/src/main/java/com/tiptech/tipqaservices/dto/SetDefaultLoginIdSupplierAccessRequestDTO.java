// LINT_TAG E09F2665098E35DC3C2557906B1663FBB4800A6C29EAF90AD7E5F5E0924F2063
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
