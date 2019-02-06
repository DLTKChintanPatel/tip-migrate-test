// LINT_TAG 1B0D8450F1DC03332E82367A359E48667E31BEA5E0A3DB8BC22DE1B1E9583933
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
