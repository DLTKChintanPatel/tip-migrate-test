// LINT_TAG 5F5C6002CCF34D89EAAD0A4E14167B3850A7B2B7BC5B220A664B9EA12B2FAFC3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


import java.util.List;

public class SnCustomElementDataDTO extends CustomElementDataDTO {
    
    private long snTransHistSnsn;
    private String serialNum;

    private List<SnAssetCustomDataSaveDTO> recordAssetData;

    public long getSnTransHistSnsn() {
        return snTransHistSnsn;
    }

    public void setSnTransHistSnsn(long snTransHistSnsn) {
        this.snTransHistSnsn = snTransHistSnsn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public List<SnAssetCustomDataSaveDTO> getRecordAssetData() {
        return recordAssetData;
    }

    public void setRecordAssetData(List<SnAssetCustomDataSaveDTO> recordAssetData) {
        this.recordAssetData = recordAssetData;
    }
    
}
