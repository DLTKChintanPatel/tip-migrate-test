// LINT_TAG 5ACEB8720A2EC657D6660448EAF0EFEF24F9487B9EFA562FAB7B2EE42E242599
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class ProcessAgentEscalationChDTO extends BaseDTO {
    private long chIdentificationPk;
    private long chsn;
    private String chStatus;
    private String chType;
    private String chNumber;
    private String chWhoResp;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)     
    private Date nextEscDate;
    private String lastEscLoginid;
    private String businessUnit;
    private long revision;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)  
    private Date actionDate;
    
    
    public ProcessAgentEscalationChDTO(Object[] element) {
        int i = 0;
        this.chIdentificationPk = ((Number)element[i++]).longValue();
        this.chsn = ((Number)element[i++]).longValue();
        this.chStatus = (String) element[i++];
        this.chType = (String) element[i++];
        this.chNumber = (String) element[i++];
        this.chWhoResp = (String) element[i++];
        this.whoModified = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.nextEscDate = (Date) element[i++];
        this.lastEscLoginid = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.revision = ((Number)element[i++]).longValue();
        this.actionDate = (Date) element[i++];
    }

    public long getChIdentificationPk() {
        return chIdentificationPk;
    }

    public void setChIdentificationPk(long chIdentificationPk) {
        this.chIdentificationPk = chIdentificationPk;
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }

    public String getChNumber() {
        return chNumber;
    }

    public void setChNumber(String chNumber) {
        this.chNumber = chNumber;
    }

    public String getChWhoResp() {
        return chWhoResp;
    }

    public void setChWhoResp(String chWhoResp) {
        this.chWhoResp = chWhoResp;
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

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public String getLastEscLoginid() {
        return lastEscLoginid;
    }

    public void setLastEscLoginid(String lastEscLoginid) {
        this.lastEscLoginid = lastEscLoginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Date getActionDate() {
        return actionDate;
    }

    public void setActionDate(Date actionDate) {
        this.actionDate = actionDate;
    }
}
