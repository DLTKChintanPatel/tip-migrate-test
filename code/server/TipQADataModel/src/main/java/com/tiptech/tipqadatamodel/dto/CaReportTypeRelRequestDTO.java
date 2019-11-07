// LINT_TAG E4DD9E6B458A768EE2FAE1E5BE31975150B937E490635E0454AAAAC193142211
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;

/**
 *
 * @author rs
 */
public class CaReportTypeRelRequestDTO {
    private String businessUnit;
    private String type;
    private CaTypeRptTypeRel caTypeReportTypeRelRecord;
    private boolean isNew;
    private String caRptType;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public CaTypeRptTypeRel getCaTypeReportTypeRelRecord() {
        return caTypeReportTypeRelRecord;
    }

    public void setCaTypeReportTypeRelRecord(CaTypeRptTypeRel caTypeReportTypeRelRecord) {
        this.caTypeReportTypeRelRecord = caTypeReportTypeRelRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getCaRptType() {
        return caRptType;
    }

    public void setCaRptType(String caRptType) {
        this.caRptType = caRptType;
    }
}
