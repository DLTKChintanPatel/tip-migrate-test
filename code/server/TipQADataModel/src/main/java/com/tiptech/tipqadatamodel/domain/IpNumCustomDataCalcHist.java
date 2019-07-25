// LINT_TAG CBF9D6DEBC1D855242A2D054C07072EF4F51979246CD6A64F4CE4E3B6DBF1BE9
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


public class IpNumCustomDataCalcHist extends DomainBase {
    
    private long ipNumCustomDataCalcHistPk;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private long critFk;
    private long gUiElementsFk;
    private long elementId;
    private String businessUnit;
    @Lob
    @Basic(fetch = FetchType.EAGER) 
    @Column(name="CUSTOM_DATA_CALC", columnDefinition="CLOB", nullable=true)
    private Clob customDataCalc;
    private long ipNumResultFk;
    private String moduleName;

    public long getIpNumCustomDataCalcHistPk() {
        return ipNumCustomDataCalcHistPk;
    }

    public void setIpNumCustomDataCalcHistPk(long ipNumCustomDataCalcHistPk) {
        this.ipNumCustomDataCalcHistPk = ipNumCustomDataCalcHistPk;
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

    public long getCritFk() {
        return critFk;
    }

    public void setCritFk(long critFk) {
        this.critFk = critFk;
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

    public Clob getCustomDataCalc() {
        return customDataCalc;
    }

    public void setCustomDataCalc(Clob customDataCalc) {
        this.customDataCalc = customDataCalc;
    }

    public long getIpNumResultFk() {
        return ipNumResultFk;
    }

    public void setIpNumResultFk(long ipNumResultFk) {
        this.ipNumResultFk = ipNumResultFk;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
    
    
}
