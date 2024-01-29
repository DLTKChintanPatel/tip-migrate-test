// LINT_TAG 4A87BC064676B09D6C5A8B691E51F9586B25349285EA9321D9EDCB224B4E4324
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class LocCodeBinRelListRequestDTO extends BaseRequestDTO{
    
    private String locationCode;
    private String orgBu;
    
    public LocCodeBinRelListRequestDTO() {
    }

    public String getOrgBu() {
        return orgBu;
    }

    public void setOrgBu(String orgBu) {
        this.orgBu = orgBu;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }
}
