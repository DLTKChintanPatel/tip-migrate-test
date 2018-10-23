/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationCodes;

/**
 *
 * @author rs
 */
public class LocCodeBinRelListRequestDTO extends BaseRequestDTO{
    
    private String locationCode;
    private String orgBu;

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
