// LINT_TAG EDBC2B7692548A5DF1C14ED3C2FA9AB9F32D244BE28C8B7B4284E160993DFFA2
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
public class FracasIdentifierRequestDTO extends RequestDTO {
    
    private Long gFracasIdentifierPk;
    private String fracasIdentifier;
    private String description;
    private String rStatus;
    private String businessUnit;
    
    public FracasIdentifierRequestDTO() {}

    public Long getgFracasIdentifierPk() {
        return gFracasIdentifierPk;
    }

    public void setgFracasIdentifierPk(Long gFracasIdentifierPk) {
        this.gFracasIdentifierPk = gFracasIdentifierPk;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if( StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if( StringUtils.isEmpty(fracasIdentifier)) {
            message = addMessage(message, "\nFRACAS Identifier : ");
            message.append(fracasIdentifier);
        }
        if( StringUtils.isEmpty(rStatus)) {
            message = addMessage(message, "\nStatus : ");
            message.append(rStatus);
        }
        return message;
    }
}
