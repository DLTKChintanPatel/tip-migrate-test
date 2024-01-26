// LINT_TAG 3219B7E10057EC58E599ED832B84497882A8A43A019C6DE7E8094822B07F4889
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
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
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String businessUnit;
    private String rStatus;
    
    private String memoText;
    private boolean commentChanged;
    private boolean reactivate;
    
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

    public boolean isReactivate() {
        return reactivate;
    }

    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}
