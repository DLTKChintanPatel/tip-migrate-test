/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class IpRecMinimalInfoObj {
    private BigDecimal ipsn;
    private String businessUnit;
    private String ipStatus;

    public IpRecMinimalInfoObj() {
    }

    public IpRecMinimalInfoObj(Object[] elem) {
        this.ipsn = (BigDecimal)elem[0];
        this.businessUnit = (String)elem[1];
        this.ipStatus = (String)elem[2];
    }
    
    

    public BigDecimal getIpsn() {
        return ipsn;
    }

    public void setIpsn(BigDecimal ipsn) {
        this.ipsn = ipsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getIpStatus() {
        return ipStatus;
    }

    public void setIpStatus(String ipStatus) {
        this.ipStatus = ipStatus;
    }
    
    
}
