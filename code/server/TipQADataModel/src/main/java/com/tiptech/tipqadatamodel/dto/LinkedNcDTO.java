// LINT_TAG F24A85FABC1503AC004A3F97FB5BBAD1BD439714283DE98D450586D02DD8F69E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class LinkedNcDTO {
    
    private long ncsn;
    private String ncnumber;
    private String ncStatus;
    private long ncQtyNc;
    private String modLinkFrom;
    private Long modLinkSn;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public long getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(long ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }
    
    

}
