// LINT_TAG 85B7791746C18F52AF8C1675C7FE8F799CB90FC970C1E32B4D99336697C1DBB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.sql.Clob;
import java.util.Date;
import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.FetchType;
import javax.persistence.Lob;


public class SnCustDataCalcHist extends DomainBase{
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
    @Lob
    @Basic(fetch = FetchType.EAGER) 
    @Column(name="CUSTOM_DATA_CALC", columnDefinition="CLOB", nullable=true)
    private Clob customDataCalc;
    private long snsn;
    private String moduleName;
    private long snTransHistSnsn;
    private String serialNum;
    private String batchNumber;

    public long getSnCustDataCalcHistPk() {
        return snCustDataCalcHistPk;
    }

    public void setSnCustDataCalcHistPk(long snCustDataCalcHistPk) {
        this.snCustDataCalcHistPk = snCustDataCalcHistPk;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public long getOpCodePk() {
        return opCodePk;
    }

    public void setOpCodePk(long opCodePk) {
        this.opCodePk = opCodePk;
    }

    public long getgUiElementsFk() {
        return gUiElementsFk;
    }

    public void setgUiElementsFk(long gUiElementsFk) {
        this.gUiElementsFk = gUiElementsFk;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public Clob getCustomDataCalc() {
        return customDataCalc;
    }

    public void setCustomDataCalc(Clob customDataCalc) {
        this.customDataCalc = customDataCalc;
    }
    
    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public long getSnTransHistSnsn() {
        return snTransHistSnsn;
    }

    public void setSnTransHistSnsn(long snTransHistSnsn) {
        this.snTransHistSnsn = snTransHistSnsn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }
    
    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }
}
