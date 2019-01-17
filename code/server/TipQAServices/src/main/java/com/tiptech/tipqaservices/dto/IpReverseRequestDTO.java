// LINT_TAG A5B1367BB28393B920A83CE73A8F14DA1EEE9E77E8EF1B711C577D85CC91E619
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
public class IpReverseRequestDTO {
    private String ipRecordNewStatus;
    private long ipsn;
    private String businessUnit;

    public String getIpRecordNewStatus() {
        return ipRecordNewStatus;
    }

    public void setIpRecordNewStatus(String ipRecordNewStatus) {
        this.ipRecordNewStatus = ipRecordNewStatus;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
