// LINT_TAG EDC6C573475AE78C87261A7BE5C8FD84EC91BF3FD086F42D74F76209A0D2DFC4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class PartNumberResponseDTO extends BaseDTO{
   
    private String businessUnit;
    private String poNumber;
    private long poLine;
    private String partNumber;
    private String mfgPartNumber;
    private String partDesc;
    private String supplier;
    private String siteCode;
    private String commRefNum;
    private String partRevision;
    private String mslLevel;
    private String partBuyer;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByHeatCode;
    private String traceByDateCode;
    private String modelNumber;
    private String partCriticalityCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }
    
    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    @Override
    public String toString() {
        return "PartNumberResponseDTO{" + "businessUnit=" + businessUnit + ", poNumber=" + poNumber + ", poLine=" + poLine + ", partNumber=" + partNumber + ", mfgPartNumber=" + mfgPartNumber + ", partDesc=" + partDesc + ", supplier=" + supplier + ", siteCode=" + siteCode + ", commRefNum=" + commRefNum + ", partRevision=" + partRevision + ", mslLevel=" + mslLevel + ", partBuyer=" + partBuyer + ", traceBySerialNumber=" + traceBySerialNumber + ", traceByLotCode=" + traceByLotCode + ", traceByHeatCode=" + traceByHeatCode + ", traceByDateCode=" + traceByDateCode + ", modelNumber=" + modelNumber + ", partCriticalityCode=" + partCriticalityCode + '}';
    }
    
    
    
}
