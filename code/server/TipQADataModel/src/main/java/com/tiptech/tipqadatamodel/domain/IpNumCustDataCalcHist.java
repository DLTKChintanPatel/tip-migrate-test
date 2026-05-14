// LINT_TAG F9C30A97D89ECF8E33CA273CCE244D7E2CB86B1383D86073C63C3E7E7166DEA5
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
import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "IP_NUM_CUST_DATA_CALC_HIST")
public class IpNumCustDataCalcHist extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "IP_NUM_CUST_DATA_CALC_HIST_PK")
    private long ipNumCustDataCalcHistPk;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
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
    @Column(name = "IP_NUM_RESULT_FK", nullable = false)
    private long ipNumResultFk;
    @Column(name = "MODULE_NAME", length = 10)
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