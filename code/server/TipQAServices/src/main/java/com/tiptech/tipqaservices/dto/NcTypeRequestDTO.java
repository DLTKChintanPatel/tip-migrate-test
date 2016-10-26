/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author lgh
 */
public class NcTypeRequestDTO extends BaseDTO {
    private String typeCode;
    private Long typeRev;
    private String businessUnit;
    private String loginId;
    private Long ncQty;

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public Long getNcQty() {
        return ncQty;
    }

    public void setNcQty(Long ncQty) {
        this.ncQty = ncQty;
    }
    
}
