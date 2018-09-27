// LINT_TAG 72209A2D5894F40C5BCEE5D8ED8E09F670D44F844EC3B758394854141423D4EF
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
