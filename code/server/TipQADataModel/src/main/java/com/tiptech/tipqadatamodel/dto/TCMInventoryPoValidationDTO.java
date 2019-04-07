// LINT_TAG 5694ADBF2BFCD24542959EE02E0EFE0D5E00AC604821DE197304C1A21ACE8B22
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryPoValidationDTO {
    String poNumber;
    long poLine;
    long releaseNum;

    public TCMInventoryPoValidationDTO() {
    }

    public TCMInventoryPoValidationDTO(String poNumber, long poLine, long releaseNum) {
        this.poNumber = poNumber;
        this.poLine = poLine;
        this.releaseNum = releaseNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
    }
}
