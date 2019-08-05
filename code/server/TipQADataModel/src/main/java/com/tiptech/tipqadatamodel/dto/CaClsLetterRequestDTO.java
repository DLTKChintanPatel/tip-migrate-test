// LINT_TAG 9E90447A5EF78343DD954A228FF782736B7556FB0F3A9619FB4892B7B2B2F5CA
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
