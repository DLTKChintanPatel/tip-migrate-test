// LINT_TAG E6271C9C7CD6DA84090CE8C642CF625C07A1C700E684784B4EBDB5FAFEE53496
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class SnCustDataCalcHistDTO {
    private long snCustDataCalcHistPk;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private long opCodePk;
    private long gUiElementsFk;
    private long elementId;
    private String businessUnit;
    private String customDataCalc;
    private long snsn;
    private String moduleName;
    private String batchNumber;

    public void setSnCustDataCalcHistPk(long snCustDataCalcHistPk) {
        this.snCustDataCalcHistPk = snCustDataCalcHistPk;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setOpCodePk(long opCodePk) {
        this.opCodePk = opCodePk;
    }

    public void setgUiElementsFk(long gUiElementsFk) {
        this.gUiElementsFk = gUiElementsFk;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setCustomDataCalc(String customDataCalc) {
        this.customDataCalc = customDataCalc;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public long getSnCustDataCalcHistPk() {
        return snCustDataCalcHistPk;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public long getRevision() {
        return revision;
    }

    public long getOpCodePk() {
        return opCodePk;
    }

    public long getgUiElementsFk() {
        return gUiElementsFk;
    }

    public long getElementId() {
        return elementId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getCustomDataCalc() {
        return customDataCalc;
    }

    public long getSnsn() {
        return snsn;
    }

    public String getModuleName() {
        return moduleName;
    }
    
    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }
}
