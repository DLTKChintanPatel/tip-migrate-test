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
    private String businessUnit;
    private Long ipsn;
    private Boolean restrictAttachmentLoading;
    private Boolean forReport;

    public IPInspectDetailRequestDTO(Boolean lockRecord, String businessUnit, Long ipsn) {
        this.lockRecord = lockRecord;
        this.businessUnit = businessUnit;
        this.ipsn = ipsn;
    }

    public IPInspectDetailRequestDTO(Long ipRecordPk, Boolean lockRecord, String businessUnit, Long ipsn) {
        this.ipRecordPk = ipRecordPk;
        this.lockRecord = lockRecord;
        this.businessUnit = businessUnit;
        this.ipsn = ipsn;
    }
    

    public IPInspectDetailRequestDTO () {}

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public Boolean getRestrictAttachmentLoading() {
        return restrictAttachmentLoading;
    }

    public void setRestrictAttachmentLoading(Boolean restrictAttachmentLoading) {
        this.restrictAttachmentLoading = restrictAttachmentLoading;
    }

    public Boolean getForReport() {
        return forReport;
    }

    public void setForReport(Boolean forReport) {
        this.forReport = forReport;
    }

    public boolean validate() throws Exception {
        boolean result = true;
        if ( ipRecordPk == null || ipRecordPk == 0 ) {
            result = false;
        }
        return result;
    }
}
