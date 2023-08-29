// LINT_TAG 2DBD6FCE61387074C78CAC789319C443B566ECC197A90542249B7D3166B260B2

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

public class RiNumCustDataCalcHist extends DomainBase{
    private long riNumCustDataCalcHistPk;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
    private long riNumResultFk;
    private String moduleName;

    public RiNumCustDataCalcHist() {
    }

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

    public Clob getCustomDataCalc() {
        return customDataCalc;
    }

    public void setCustomDataCalc(Clob customDataCalc) {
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
