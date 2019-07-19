// LINT_TAG 4707FDD633A2BF0C23FD3B2D90E520A0708601CCB6E5E244C50DEA0E2A002FD1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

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
    
}
