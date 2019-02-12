// LINT_TAG 23441EFDA6C8AD9EEE5F3E9D35F984D52901D04EA7C4770E6DBEED9196F7DC0E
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
