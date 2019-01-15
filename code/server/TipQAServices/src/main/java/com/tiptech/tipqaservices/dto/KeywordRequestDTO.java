// LINT_TAG E67A07A000BAA06EB6E1178F5CEFB62F3F81C2DA05A09BFC0AA2111F8D574F70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Ryali
 */
public class KeywordRequestDTO extends RequestDTO {

    private long gkeywordPk;
    private String keyword;
    private String appliesToDm;
    private String businessUnit;
    private String appliesToDmViewer;
    private String rstatus;
    private boolean isDeleted;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;

    public long getGkeywordPk() {
        return gkeywordPk;
    }

    public void setGkeywordPk(long gkeywordPk) {
        this.gkeywordPk = gkeywordPk;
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

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }


    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if (StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }

}
