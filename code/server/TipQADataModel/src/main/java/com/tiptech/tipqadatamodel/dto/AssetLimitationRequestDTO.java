// LINT_TAG A7913D4D60EF877A4CB4698C838399519902468E2755EF74CAE5EA5CA8DA4298
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationRequestDTO extends BaseRequestDTO {

    private String toolLimitationCode;
    private String toolLimitationDesc;
    private String businessUnit;
    private String RStatus;
    private boolean isNew;

    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    public String getToolLimitationDesc() {
        return toolLimitationDesc;
    }

    public void setToolLimitationDesc(String toolLimitationDesc) {
        this.toolLimitationDesc = toolLimitationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

}
