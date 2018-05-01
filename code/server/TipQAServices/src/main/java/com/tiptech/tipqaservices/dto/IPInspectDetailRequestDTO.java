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

    public IPInspectDetailRequestDTO () {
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
