// LINT_TAG D8F18E3614165D77C7C04E0F02E9911C1F0CCA2840F90CD2F1F94A12FA0A5BDC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


public class TraceableConfigReportListDTO {
    private String llPartNumber;
    private String partNumberDesc;
    private String snNumber;
    private String lotCode;
    private String folderLoc;
    private Long level;
    private String inventoryItemNumber;

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getPartNumberDesc() {
        return partNumberDesc;
    }

    public void setPartNumberDesc(String partNumberDesc) {
        this.partNumberDesc = partNumberDesc;
    }

    public String getSnNumber() {
        return snNumber;
    }

    public void setSnNumber(String snNumber) {
        this.snNumber = snNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getFolderLoc() {
        return folderLoc;
    }

    public void setFolderLoc(String folderLoc) {
        this.folderLoc = folderLoc;
    }

    public Long getLevel() {
        return level;
    }

    public void setLevel(Long level) {
        this.level = level;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }
}
