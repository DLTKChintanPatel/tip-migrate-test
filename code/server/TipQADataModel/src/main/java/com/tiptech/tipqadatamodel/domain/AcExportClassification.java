// LINT_TAG C6D6773665948F20D759D8A722FDF35FE117CDB804F4D4E5A67CA3457F6853DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;


import java.util.Date;

/**
 *
 * @author mwi
 */
public class AcExportClassification extends DomainBase{
    
    private String exportClassification;
    private String businessUnit;
    private String exportClassificationDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String revisedBy;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRevised;

    public AcExportClassification() {
    }

    public String getExportClassification() {
        return exportClassification;
    }

    public void setExportClassification(String exportClassification) {
        this.exportClassification = exportClassification;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
}
