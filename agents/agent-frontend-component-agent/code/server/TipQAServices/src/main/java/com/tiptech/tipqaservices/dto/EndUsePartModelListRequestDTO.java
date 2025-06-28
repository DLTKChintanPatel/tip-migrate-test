// LINT_TAG 263775401E225B71315D3FFE8F4F05ED1C6A08736C114A3C2E9B0ACE3ABCC390
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class EndUsePartModelListRequestDTO extends BaseRequestDTO {
    private String modelNumber;
    private String modelDesc;
    private String loginid;

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getModelDesc() {
        return modelDesc;
    }

    public void setModelDesc(String modelDesc) {
        this.modelDesc = modelDesc;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }
}
