// LINT_TAG CB52DEF2666E50C7879BEBB066A893C90AA93E6079A87B888B30AE929CE0EE15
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
    private String rStatus;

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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
}
