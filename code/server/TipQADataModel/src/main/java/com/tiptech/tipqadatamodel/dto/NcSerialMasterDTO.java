/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author lgh
 */
public class NcSerialMasterDTO {
    private long ncsn;
    private String businessUnit;
    private String sn; //serial number
    private long ncTransactSn;
    private long modLinkTransactSn;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSn() {
        return sn;
    }

    public void setSn(String sn) {
        this.sn = sn;
    }

    public long getNcTransactSn() {
        return ncTransactSn;
    }

    public void setNcTransactSn(long ncTransactSn) {
        this.ncTransactSn = ncTransactSn;
    }

    public long getModLinkTransactSn() {
        return modLinkTransactSn;
    }

    public void setModLinkTransactSn(long modLinkTransactSn) {
        this.modLinkTransactSn = modLinkTransactSn;
    }
  
  
}
