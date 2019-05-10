// LINT_TAG CEC2507AF825CA599D2A4607D6308D4A7914004180E37B90F283B25604A19EFC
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
