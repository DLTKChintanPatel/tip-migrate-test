// LINT_TAG EEDB374CA21B1AB84007AD82E4C063607FD142B71A0B35542F41DF69030C8082
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class TCMInventoryStatusDTO {
    
    @JsonProperty("tcmInvStatPk")
    private Long tcmInvStatPk;
    @JsonProperty(value = "title")
    private String title;
    @JsonProperty(value = "desc")
    private String description;
    @JsonProperty(value = "businessUnit")
    private String businessUnit;
    private String status;
    @JsonProperty(value = "revisedBy")
    private String author;
    @JsonProperty(value = "revisedAt")
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date authoredAt;
    private String preventCheckIn;
    private String preventCheckOut;
    private String preReleaseState;
    private String defaultForNew;
    private String inActive;
    private String active;
    private String dfltOpnCntnrTransVal;
    private String alwTransAllocLabWorkOnly;
    private String defaultForTraceConfig;
    private String reactiveWhenDuplicate;
    private String preventUseExpiredMaterial;


    public Long getTcmInvStatPk() {
        return tcmInvStatPk;
    }

    public void setTcmInvStatPk(Long tcmInvStatPk) {
        this.tcmInvStatPk = tcmInvStatPk;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Date getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }

    public String getPreventCheckIn() {
        return preventCheckIn;
    }

    public void setPreventCheckIn(String preventCheckIn) {
        this.preventCheckIn = preventCheckIn;
    }

    public String getPreventCheckOut() {
        return preventCheckOut;
    }

    public void setPreventCheckOut(String preventCheckOut) {
        this.preventCheckOut = preventCheckOut;
    }

    public String getPreReleaseState() {
        return preReleaseState;
    }

    public void setPreReleaseState(String preReleaseState) {
        this.preReleaseState = preReleaseState;
    }

    public String getDefaultForNew() {
        return defaultForNew;
    }

    public void setDefaultForNew(String defaultForNew) {
        this.defaultForNew = defaultForNew;
    }

    public String getInActive() {
        return inActive;
    }

    public void setInActive(String inActive) {
        this.inActive = inActive;
    }

    public String getActive() {
        return active;
    }

    public void setActive(String active) {
        this.active = active;
    }

    public String getDfltOpnCntnrTransVal() {
        return dfltOpnCntnrTransVal;
    }

    public void setDfltOpnCntnrTransVal(String dfltOpnCntnrTransVal) {
        this.dfltOpnCntnrTransVal = dfltOpnCntnrTransVal;
    }

    public String getAlwTransAllocLabWorkOnly() {
        return alwTransAllocLabWorkOnly;
    }

    public void setAlwTransAllocLabWorkOnly(String alwTransAllocLabWorkOnly) {
        this.alwTransAllocLabWorkOnly = alwTransAllocLabWorkOnly;
    }

    public String getDefaultForTraceConfig() {
        return defaultForTraceConfig;
    }

    public void setDefaultForTraceConfig(String defaultForTraceConfig) {
        this.defaultForTraceConfig = defaultForTraceConfig;
    }

    public String getReactiveWhenDuplicate() {
        return reactiveWhenDuplicate;
    }

    public void setReactiveWhenDuplicate(String reactiveWhenDuplicate) {
        this.reactiveWhenDuplicate = reactiveWhenDuplicate;
    }
    public String getPreventUseExpiredMaterial() {
        return preventUseExpiredMaterial;
    }

    public void setPreventUseExpiredMaterial(String preventUseExpiredMaterial) {
        this.preventUseExpiredMaterial = preventUseExpiredMaterial;
    }

    public boolean validate() {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
