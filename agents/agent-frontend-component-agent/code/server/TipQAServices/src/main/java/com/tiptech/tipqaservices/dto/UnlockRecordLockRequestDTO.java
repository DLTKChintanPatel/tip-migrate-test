// LINT_TAG 14FF10A95B6A4B13135A8A6EB8384E939FEFF0112DE199A8DAB1E8D21753B11E
package com.tiptech.tipqaservices.dto;

import java.util.List;


public class UnlockRecordLockRequestDTO {
    List<Long> gLockFilePkList;

    public void setgLockFilePkList(List<Long> gLockFilePkList) {
        this.gLockFilePkList = gLockFilePkList;
    }

    public List<Long> getgLockFilePkList() {
        return gLockFilePkList;
    }
}
