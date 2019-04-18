// LINT_TAG 1B05667980F0C07B06C2C89125BCFD7E94969C194D683256C90C9046AF333ADF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rafiul
 */
public class AssociatedInventoryRequestDTO extends BaseRequestDTO {
    private String poNumber;
    private long poLine;
    private long poReleaseNum;
    private String partNumber;
    private List<String> lotCodeList;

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

    public List<String> getLotCodeList() {
        return lotCodeList;
    }

    public void setLotCodeList(List<String> lotCodeList) {
        this.lotCodeList = lotCodeList;
    }
}
