// LINT_TAG FE6C7E0BC633FC734A2B638342534EA70F3FC1053F2E52C6D8766FA245C1954A

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class RiNumCustDataCalcHistDTO extends BaseDTO{
    private long riNumCustDataCalcHistPk;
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
    private long riNumResultFk;
    private String moduleName;

    public long getRiNumCustDataCalcHistPk() {
        return riNumCustDataCalcHistPk;
    }

    public void setRiNumCustDataCalcHistPk(long riNumCustDataCalcHistPk) {
        this.riNumCustDataCalcHistPk = riNumCustDataCalcHistPk;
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

    public long getRiNumResultFk() {
        return riNumResultFk;
    }

    public void setRiNumResultFk(long riNumResultFk) {
        this.riNumResultFk = riNumResultFk;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
}
