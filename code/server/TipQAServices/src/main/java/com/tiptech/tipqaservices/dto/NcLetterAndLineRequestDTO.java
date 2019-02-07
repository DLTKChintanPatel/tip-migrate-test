// LINT_TAG 5D0756525C2D0CA05D1FE6D31A3E4654B1955BCE6628B7B25FA1918CF5E96E0D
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
public class NcLetterAndLineRequestDTO extends NcBaseDTO {
    private String ncLetter;
    private long lineNumber;

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    
    public long getLineNumber () {
        return lineNumber;
    }
    
    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    @Override
    public String toString() {
        return "NcLetterAndLineRequestDTO{" + "ncLetter=" + ncLetter + ", lineNumber=" + lineNumber + '}';
    }
    
}
