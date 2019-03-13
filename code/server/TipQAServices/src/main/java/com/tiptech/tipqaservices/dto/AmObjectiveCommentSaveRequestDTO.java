// LINT_TAG 712AE7CAFC39D7EB9AAD7B54DAA81E68014B0A799CE5D5FF657C6639BB9801D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.Date;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AmObjectiveCommentSaveRequestDTO extends RequestDTO {
    
    private long amObjCommentsPk;
    private long uniquesn;
    private String shortDesc;
    private Long objCommentMtsn;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    private String rStatus;
    
    private String memoText;
    private boolean commentChanged;
    
    public AmObjectiveCommentSaveRequestDTO() {}

    public long getAmObjCommentsPk() {
        return amObjCommentsPk;
    }

    public void setAmObjCommentsPk(long amObjCommentsPk) {
        this.amObjCommentsPk = amObjCommentsPk;
    }

    public long getUniquesn() {
        return uniquesn;
    }

    public void setUniquesn(long uniquesn) {
        this.uniquesn = uniquesn;
    }

    public String getShortDesc() {
        return shortDesc;
    }

    public void setShortDesc(String shortDesc) {
        this.shortDesc = shortDesc;
    }

    public Long getObjCommentMtsn() {
        return objCommentMtsn;
    }

    public void setObjCommentMtsn(Long objCommentMtsn) {
        this.objCommentMtsn = objCommentMtsn;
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

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isCommentChanged() {
        return commentChanged;
    }

    public void setCommentChanged(boolean commentChanged) {
        this.commentChanged = commentChanged;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getShortDesc())) {
            message = addMessage(message, "\nDescription : ");
            message.append(getBusinessUnit());
        }
        return message;
    }
    
}
