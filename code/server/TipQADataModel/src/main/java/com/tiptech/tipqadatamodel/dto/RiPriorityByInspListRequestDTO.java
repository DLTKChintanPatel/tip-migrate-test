// LINT_TAG DB34EC59777769AA46FD8056E3622523CF6D8F667DBFFEDF7DC0F4107008D678
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author tab
 */
public class RiPriorityByInspListRequestDTO extends BaseRequestDTO {
    String receiverNum;
    String poNumber;
    Long lineNumber;
    String supplier;
    String inspPriority;
    String inspStatus;
    String partNumber;
    String siteCode;
    Long risn;

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    @Override
    public String toString() {
        return "RiPriorityByInspListRequestDTO{" + "receiverNum=" + receiverNum + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", supplier=" + supplier + ", inspPriority=" + inspPriority + ", inspStatus=" + inspStatus + ", partNumber=" + partNumber + ", siteCode=" + siteCode + ", risn=" + risn + '}';
    }
    
}
