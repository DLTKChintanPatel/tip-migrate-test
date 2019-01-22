// LINT_TAG EC609C5FCE6F1B3855758B2A086BFB8BA1CE833D5F39DFB7EDD9F1D3288A83BF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class IPInspectDetailRequestDTO {

    private Long ipRecordPk;
    private Boolean lockRecord;
    private String businessunit;
    private Long ipsn;

    public IPInspectDetailRequestDTO(Boolean lockRecord, String businessunit, Long ipsn) {
        this.lockRecord = lockRecord;
        this.businessunit = businessunit;
        this.ipsn = ipsn;
    }

    public IPInspectDetailRequestDTO(Long ipRecordPk, Boolean lockRecord, String businessunit, Long ipsn) {
        this.ipRecordPk = ipRecordPk;
        this.lockRecord = lockRecord;
        this.businessunit = businessunit;
        this.ipsn = ipsn;
    }
    

    public IPInspectDetailRequestDTO () {
    }

    public String getBusinessunit() {
        return businessunit;
    }

    public void setBusinessunit(String businessunit) {
        this.businessunit = businessunit;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public Long getIpRecordPk () {
        return ipRecordPk;
    }

    public void setIpRecordPk ( Long ipRecordPk ) {
        this.ipRecordPk = ipRecordPk;
    }

    public Boolean getLockRecord () {
        return lockRecord;
    }

    public void setLockRecord ( Boolean lockRecord ) {
        this.lockRecord = lockRecord;
    }

    public boolean validate() throws Exception {
        boolean result = true;
        if ( ipRecordPk == null || ipRecordPk == 0 ) {
            result = false;
        }
        return result;
    }
}
