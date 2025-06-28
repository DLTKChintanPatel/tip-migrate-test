// LINT_TAG 7C6D3132B2C763BD14FB8D4D76467CC7845C384AF53A1A80DF6698ED3A8D579D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class ProcessAgentEscalationNcDTO extends BaseDTO{
    private long nonconformPk;
    private long ncsn;
    private String ncStatus;
    private String ncType;
    private String ncnumber;
    private String ncWhoResp;
    private String ncProject;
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

    public ProcessAgentEscalationNcDTO() {
    }
    
    public ProcessAgentEscalationNcDTO(Object[] element) {
        int i = 0;
        this.nonconformPk = ((Number)element[i++]).longValue();
        this.ncsn = ((Number)element[i++]).longValue();
        this.ncStatus = (String) element[i++];
        this.ncType = (String) element[i++];
        this.ncnumber = (String) element[i++];
        this.ncWhoResp = (String) element[i++];
        this.ncProject = (String) element[i++];
        this.whoModified = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.nextEscDate = (Date) element[i++];
        this.lastEscLoginid = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.revision = ((Number)element[i++]).longValue();
        this.actionDate = (Date) element[i++];
    }
    
    public long getNonconformPk() {
        return nonconformPk;
    }

    public void setNonconformPk(long nonconformPk) {
        this.nonconformPk = nonconformPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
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
