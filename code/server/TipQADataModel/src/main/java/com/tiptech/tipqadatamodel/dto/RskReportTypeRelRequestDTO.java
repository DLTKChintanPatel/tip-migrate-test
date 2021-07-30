// LINT_TAG 3AA7D5675CD05E58BC999F400026E13C20D6F58CD87C41131063A72AD334BAD9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

/**
 *
 * @author selva
 */
public class RskReportTypeRelRequestDTO {
    private String businessUnit;
    private String type;
    private RskTypeCaTypeRel rskTypeCaTypeRelRecord;
    private boolean isNew;
    private String rskRptType;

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

    public RskTypeCaTypeRel getRskTypeCaTypeRelRecord() {
        return rskTypeCaTypeRelRecord;
    }

    public void setRskTypeCaTypeRelRecord(RskTypeCaTypeRel rskTypeCaTypeRelRecord) {
        this.rskTypeCaTypeRelRecord = rskTypeCaTypeRelRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getRskRptType() {
        return rskRptType;
    }

    public void setRskRptType(String rskRptType) {
        this.rskRptType = rskRptType;
    }
}
