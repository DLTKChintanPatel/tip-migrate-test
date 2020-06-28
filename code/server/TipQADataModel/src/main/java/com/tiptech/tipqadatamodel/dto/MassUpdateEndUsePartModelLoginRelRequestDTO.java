// LINT_TAG B117CF8168039D78666239341068AAD05F5E78F6AD327F316778BF67C0AB6C6
package com.tiptech.tipqadatamodel.dto;

public class MassUpdateEndUsePartModelLoginRelRequestDTO extends  BaseRequestDTO {
    private String modelNumber;
    private String loginIdFrm;
    private String loginIdTo;

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getLoginIdFrm() {
        return loginIdFrm;
    }

    public void setLoginIdFrm(String loginIdFrm) {
        this.loginIdFrm = loginIdFrm;
    }

    public String getLoginIdTo() {
        return loginIdTo;
    }

    public void setLoginIdTo(String loginIdTo) {
        this.loginIdTo = loginIdTo;
    }


}
