// LINT_TAG 146C64A471DA7851BA294170AE0C23097F5B0AF9CDC781E3D27E597C21E62EFC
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
