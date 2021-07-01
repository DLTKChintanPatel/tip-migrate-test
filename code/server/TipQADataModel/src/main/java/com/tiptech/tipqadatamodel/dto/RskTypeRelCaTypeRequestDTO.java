// LINT_TAG 3AA7D5675CD05E58BC999F400026E13C20D6F58CD87C41131063A72AD334BAD9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;

/**
 *
 * @author rs
 */
public class RskTypeRelCaTypeRequestDTO {
    private String businessUnit;
    private String rskType;
    private RskTypeCaTypeRel rskTypeCaTypeRelRecord;
    private boolean isNew;
    private String caType;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public RskTypeCaTypeRel getRskTypeCaTypeRelRecord() {
        return rskTypeCaTypeRelRecord;
    }

    public void setRskTypeCaTypeRelRecord(RskTypeCaTypeRel rskTypeCaTypeRelRecord) {
        this.rskTypeCaTypeRelRecord = rskTypeCaTypeRelRecord;
    }

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }


}
