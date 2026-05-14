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

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "RI_NUM_CUST_DATA_CALC_HIST")
public class RiNumCustDataCalcHist extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RI_NUM_CUST_DATA_CALC_HIST_PK")
    private long riNumCustDataCalcHistPk;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false)
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "CRIT_FK", nullable = false)
    private long critFk;
    @Column(name = "G_UI_ELEMENTS_FK", nullable = false)
    private long gUiElementsFk;
    @Column(name = "ELEMENT_ID", nullable = false)
    private long elementId;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Basic(fetch = FetchType.EAGER) 
    @Column(name="CUSTOM_DATA_CALC", columnDefinition="CLOB", nullable=true)
    private Clob customDataCalc;
    @Column(name = "RI_NUM_RESULT_FK", nullable = false)
    private long riNumResultFk;
    @Column(name = "MODULE_NAME", length = 10)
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