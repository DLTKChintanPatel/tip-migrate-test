// LINT_TAG A3DDB015FA5FACB01C1283E0147F2F2A0A405A9A28EA974671BF60E59AA4837A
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
