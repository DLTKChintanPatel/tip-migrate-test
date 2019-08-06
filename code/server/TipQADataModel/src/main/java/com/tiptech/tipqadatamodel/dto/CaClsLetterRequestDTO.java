// LINT_TAG 64804F5998431B2BD3F9005864BA1C285162DEC897955129DCA9A0BDCBD0CAB7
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
public class CaClsLetterRequestDTO extends BaseRequestDTO {
    private long casn;
    private String caLetter;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }
    
}
