// LINT_TAG AB27153AD53C4911F93B786EB6B09D789FE5915EA3F9801274F4DE71B27C6EE4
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
