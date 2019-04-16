// LINT_TAG 47683B69576FFABD68E25CE5945ED271A91C029B8AA3B92CBCF36581D4057317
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
public class AssociatedInventoryRequestDTO extends BaseRequestDTO {
    private String poNumber;
    private long poLine;
    private long poReleaseNum;
    private String partNumber;

    public AssociatedInventoryRequestDTO() {
    }

    public AssociatedInventoryRequestDTO(String poNumber, long poLine, long poReleaseNum, String partNumber) {
        this.poNumber = poNumber;
        this.poLine = poLine;
        this.poReleaseNum = poReleaseNum;
        this.partNumber = partNumber;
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

    public long getPoReleaseNum() {
        return poReleaseNum;
    }

    public void setPoReleaseNum(long poReleaseNum) {
        this.poReleaseNum = poReleaseNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
