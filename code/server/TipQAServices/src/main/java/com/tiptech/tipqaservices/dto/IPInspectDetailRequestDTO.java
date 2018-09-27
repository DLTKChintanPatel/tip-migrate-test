// LINT_TAG 62A34DF13403A05FDFD18CDFCF400634504EFE0F745DF8A96F504AE40221ADFC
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
