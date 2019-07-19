// LINT_TAG 86FA339E0247E9BCF7A0C412606A6B0E3ED1CAD4A2CE8B77BC587407F72474A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author mwi
 */
public class AcExportClassificationRequestDTO {
    
    private String exportClassification;
    private String exportClassificationDesc;
    private String rStatus;
    private String businessUnit;
    private boolean includeChild;

    public AcExportClassificationRequestDTO() {
    }

    public String getExportClassification() {
        return exportClassification;
    }

    public void setExportClassification(String exportClassification) {
        this.exportClassification = exportClassification;
    }

    public String getExportClassificationDesc() {
        return exportClassificationDesc;
    }

    public void setExportClassificationDesc(String exportClassificationDesc) {
        this.exportClassificationDesc = exportClassificationDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeChild() {
        return includeChild;
    }

    public void setIncludeChild(boolean includeChild) {
        this.includeChild = includeChild;
    }
    
}
