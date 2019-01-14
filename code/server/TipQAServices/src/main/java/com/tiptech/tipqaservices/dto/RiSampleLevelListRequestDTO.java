// LINT_TAG A0854F38F781E7E0667F26C0B15E938C947AA0B19FBE6743DC6DCCAEA0E6DF57
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class RiSampleLevelListRequestDTO {
    private String businessUnit;
    private long riMasterPk;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRiMasterPk() {
        return riMasterPk;
    }

    public void setRiMasterPk(long riMasterPk) {
        this.riMasterPk = riMasterPk;
    }
    
    
}
