// LINT_TAG 41340AA8B8C0A4D285EA622AD6353586D65CCA32A172249EC4F8C67AFDF75663
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class IpNumCustDataCalcHistDTO extends BaseDTO {
    private long ipNumCustDataCalcHistPk;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private long critFk;
    private long gUiElementsFk;
    private long elementId;
    private String businessUnit;
    private String customDataCalc;
    private long ipNumResultFk;
    private String moduleName;

    public long getIpNumCustDataCalcHistPk() {
        return ipNumCustDataCalcHistPk;
    }

    public void setIpNumCustDataCalcHistPk(long ipNumCustDataCalcHistPk) {
        this.ipNumCustDataCalcHistPk = ipNumCustDataCalcHistPk;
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

    public String getCustomDataCalc() {
        return customDataCalc;
    }

    public void setCustomDataCalc(String customDataCalc) {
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
