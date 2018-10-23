// LINT_TAG 4C7DD8605B43D7A9D6C72D4BA650222FD772740A5FF766090844B23908EE8F61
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
