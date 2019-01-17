// LINT_TAG 786D2896E9C353262599BC49EF65382AAE41B6E136066A530F5EE8D3889D2ECE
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
