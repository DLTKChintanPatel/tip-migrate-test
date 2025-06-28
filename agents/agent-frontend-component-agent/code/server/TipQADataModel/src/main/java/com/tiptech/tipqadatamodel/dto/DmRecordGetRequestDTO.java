// LINT_TAG 29FEF5174E2E29DA1BC9E64C9EAA3EC27EFB7A07564C06DF80DBFB05346BA2BF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class DmRecordGetRequestDTO extends BaseRequestDTO {
    private Long dmsn;
    private String rowBu;
    private String loginId;
    private boolean lockRecord;

    public boolean isLockRecord() {
        return lockRecord;
    }

    public void setLockRecord(boolean lockRecord) {
        this.lockRecord = lockRecord;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRowBu() {
        return rowBu;
    }

    public void setRowBu(String rowBu) {
        this.rowBu = rowBu;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }
}
