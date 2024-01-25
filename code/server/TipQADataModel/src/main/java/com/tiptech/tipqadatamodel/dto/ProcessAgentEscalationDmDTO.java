// LINT_TAG 78D2B3BEEB59412B08BD23DE46EE9846756242F1A73E6D2C7064E793569A9C50

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class ProcessAgentEscalationDmDTO extends BaseDTO{
    private long dmDocumentPk;
    private long dmsn;
    private String dmStatus;
    private String dmTypeCode;
    private String whoResp;
    private String whoModified;;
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

    public ProcessAgentEscalationDmDTO() {
    }
    
    public ProcessAgentEscalationDmDTO(Object[] element){
        int i = 0;
        this.dmDocumentPk = ((Number)element[i++]).longValue();
        this.dmsn = ((Number)element[i++]).longValue();
        this.dmStatus = (String) element[i++];
        this.dmTypeCode = (String) element[i++];
        this.whoResp = (String) element[i++];
        this.whoModified = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.nextEscDate = (Date) element[i++];
        this.lastEscLoginid = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.revision = ((Number)element[i++]).longValue();
        this.actionDate = (Date) element[i++];
    }

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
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
