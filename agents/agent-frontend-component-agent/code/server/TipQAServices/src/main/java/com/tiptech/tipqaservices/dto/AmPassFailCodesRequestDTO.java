// LINT_TAG 793D3FBA34FA3EFB9A1FF719A60A1EC8A9E2E8F5CCA578925FF716563BB1FCF0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AmPassFailCodesRequestDTO extends RequestDTO {

    private String pfCode;
    private String pfCodeDesc;
    private String pfCodeStatus;
    private String businessUnit;
    private String rStatus;
    private Boolean queryLbu = false;

    public AmPassFailCodesRequestDTO() {
    }

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getPfCode() {
        return pfCode;
    }

    public void setPfCode(String pfCode) {
        this.pfCode = pfCode;
    }

    public String getPfCodeDesc() {
        return pfCodeDesc;
    }

    public void setPfCodeDesc(String pfCodeDesc) {
        this.pfCodeDesc = pfCodeDesc;
    }

    public String getPfCodeStatus() {
        return pfCodeStatus;
    }

    public void setPfCodeStatus(String pfCodeStatus) {
        this.pfCodeStatus = pfCodeStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        return message;
    }
}
