// LINT_TAG 77EE1214BF7152E6432328C762903001E0B4C05ADD2E42144CF7C62F9DEBDC2F

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class ProcessAgentEscalationCaDTO extends BaseDTO{
    private long correctPk;
    private long casn;
    private String caStatus;
    private String caType;
    private String canumber;
    private String caWhoResp;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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

    public ProcessAgentEscalationCaDTO() {
    }

    public ProcessAgentEscalationCaDTO(Object[] element) {
        int i = 0;
        this.correctPk = ((Number)element[i++]).longValue();
        this.casn = ((Number)element[i++]).longValue();
        this.caStatus = (String) element[i++];
        this.caType = (String) element[i++];
        this.canumber = (String) element[i++];
        this.caWhoResp = (String) element[i++];
        this.whoModified = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.nextEscDate = (Date) element[i++];
        this.lastEscLoginid = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.revision = ((Number)element[i++]).longValue();
        this.actionDate = (Date) element[i++];
    }
    
    public long getCorrectPk() {
        return correctPk;
    }

    public void setCorrectPk(long correctPk) {
        this.correctPk = correctPk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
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
