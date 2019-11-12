// LINT_TAG E69F8442E49FFF8A2768254B0F662F62A6F0B224B9CBBDA547F295383A79D281
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class ApPurgeRecords extends DomainBase {
    
    private long apPurgeRecordsPk;
    private long apsn;
    private String businessUnit;
    private String module;
    private Long referenceSn;
    private String referenceDoc;
    private long referenceType;
    private String whoApproved;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateApproved;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateDestroy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateScheduled;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoScheduled;
    private String whoModified;
    private String rStatus;
    private String systemMsg;

    public long getApPurgeRecordsPk() {
        return apPurgeRecordsPk;
    }

    public void setApPurgeRecordsPk(long apPurgeRecordsPk) {
        this.apPurgeRecordsPk = apPurgeRecordsPk;
    }

    public long getApsn() {
        return apsn;
    }

    public void setApsn(long apsn) {
        this.apsn = apsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public Long getReferenceSn() {
        return referenceSn;
    }

    public void setReferenceSn(Long referenceSn) {
        this.referenceSn = referenceSn;
    }

    public String getReferenceDoc() {
        return referenceDoc;
    }

    public void setReferenceDoc(String referenceDoc) {
        this.referenceDoc = referenceDoc;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public Date getDateDestroy() {
        return dateDestroy;
    }

    public void setDateDestroy(Date dateDestroy) {
        this.dateDestroy = dateDestroy;
    }

    public Date getDateScheduled() {
        return dateScheduled;
    }

    public void setDateScheduled(Date dateScheduled) {
        this.dateScheduled = dateScheduled;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoScheduled() {
        return whoScheduled;
    }

    public void setWhoScheduled(String whoScheduled) {
        this.whoScheduled = whoScheduled;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getSystemMsg() {
        return systemMsg;
    }

    public void setSystemMsg(String systemMsg) {
        this.systemMsg = systemMsg;
    }

    public long getReferenceType() {
        return referenceType;
    }

    public void setReferenceType(long referenceType) {
        this.referenceType = referenceType;
    }
}
