// LINT_TAG A51381CEB3650412FE8BF46BA31BA526B152A01C20C30A33053F0821F278FD7C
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
    private String dateCode;
    private String heatCode;
    private String traceCode;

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

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }
}
