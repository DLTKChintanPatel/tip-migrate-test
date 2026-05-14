// LINT_TAG CA22C3487450E6967E67B5A59B6DD145D3519354AEABE7A4B82986AEF36B2A0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;


import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mwi
 */
@Entity
@Table(name = "AC_EXPORT_CLASSIFICATION")
public class AcExportClassification extends DomainBase{

    @EmbeddedId
    private AcExportClassificationId acExportClassificationId;
    
    @Transient
    private String exportClassification;
    @Transient
    private String businessUnit;
    @Column(name = "EXPORT_CLASSIFICATION_DESC", length = 255)
    private String exportClassificationDesc;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;

    public AcExportClassification() {
        this.acExportClassificationId = new AcExportClassificationId();
    }

    public String getExportClassification() {
        return exportClassification;
    }

    public void setExportClassification(String exportClassification) {
        this.exportClassification = exportClassification;
        this.acExportClassificationId.setExportClassification(exportClassification);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.acExportClassificationId.setBusinessUnit(businessUnit);
    }

    public String getExportClassificationDesc() {
        return exportClassificationDesc;
    }

    public void setExportClassificationDesc(String exportClassificationDesc) {
        this.exportClassificationDesc = exportClassificationDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public AcExportClassificationId getAcExportClassificationId() {
        return acExportClassificationId;
    }

    public void setAcExportClassificationId(AcExportClassificationId acExportClassificationId) {
        this.acExportClassificationId = acExportClassificationId;
        this.exportClassification = this.acExportClassificationId.getExportClassification();
        this.businessUnit = this.acExportClassificationId.getBusinessUnit();
    }
}