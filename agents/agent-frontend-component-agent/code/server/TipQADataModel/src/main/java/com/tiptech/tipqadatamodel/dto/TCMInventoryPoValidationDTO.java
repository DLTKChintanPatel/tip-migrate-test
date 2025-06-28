// LINT_TAG FA5BAFB059DC239C000F5D18A71EA33FC0E458135184FCDEF5196D1D14436FD6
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
