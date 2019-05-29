// LINT_TAG 729F46F10B6AAD3A834AE5AB9FA71A79740CE1FAC70BD7C020B7F94772845BB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class SnCustomElementDataDTO extends CustomElementDataDTO {
    
    private long snTransHistSnsn;
    private String serialNum;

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
    
}
