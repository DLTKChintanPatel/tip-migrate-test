// LINT_TAG 3CABD72290290AFE8BE8D4390DD76D23BE2F1633740E3FBCFC31D29326D11F8B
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
 * @author Ryali
 */
public class KeywordRequestDTO extends RequestDTO {
    
     private long gKeywordPk;
     private String keyword;
     private String appliesToDm;
     private String businessUnit;
     private String appliesToDmViewer;
     private String RStatus;

    public long getgKeywordPk() {
        return gKeywordPk;
    }

    public void setgKeywordPk(long gKeywordPk) {
        this.gKeywordPk = gKeywordPk;
    }

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public String getAppliesToDm() {
        return appliesToDm;
    }

    public void setAppliesToDm(String appliesToDm) {
        this.appliesToDm = appliesToDm;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToDmViewer() {
        return appliesToDmViewer;
    }

    public void setAppliesToDmViewer(String appliesToDmViewer) {
        this.appliesToDmViewer = appliesToDmViewer;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    
    
    
    
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
    
}
