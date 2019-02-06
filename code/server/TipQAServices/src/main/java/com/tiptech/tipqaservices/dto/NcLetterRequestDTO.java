// LINT_TAG 94433FDE1300BE44D5512FFFC80D48C76D052483F0CED31B13D3E67DEF1953CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author tab
 */
public class NcLetterRequestDTO extends NcBaseDTO {
    private String ncLetter;

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    @Override
    public String toString() {
        return "NcLetterRequestDTO{" + "ncLetter=" + ncLetter + '}';
    }
    
}
