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
    private long ncTransactSN;
    private long modLinkTransactSN;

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

    public long getNcTransactSN() {
        return ncTransactSN;
    }

    public void setNcTransactSN(long ncTransactSN) {
        this.ncTransactSN = ncTransactSN;
    }

    public long getModLinkTransactSN() {
        return modLinkTransactSN;
    }

    public void setModLinkTransactSN(long modLinkTransactSN) {
        this.modLinkTransactSN = modLinkTransactSN;
    }
  
  
}
