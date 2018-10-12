package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Paul
 */
public class NcVoidDataRequestDTO {

    private String ncnumber;
    private String ncPn;
    private List<String> ncStatus;
    private String ncCommodity;
    private String ncWhoResp;
    private String ncRecNum;
    private String ncPo;
    private String ncLn;
    private String ncSupplier;
    private String ncSupPn;
    private String ncFailChain;
    private String ncReferenceDoc;
    private String workOrder;

    public NcVoidDataRequestDTO() {
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public List<String> getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(List<String> ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public String getNcLn() {
        return ncLn;
    }

    public void setNcLn(String ncLn) {
        this.ncLn = ncLn;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcSupPn() {
        return ncSupPn;
    }

    public void setNcSupPn(String ncSupPn) {
        this.ncSupPn = ncSupPn;
    }

    public String getNcFailChain() {
        return ncFailChain;
    }

    public void setNcFailChain(String ncFailChain) {
        this.ncFailChain = ncFailChain;
    }

    public String getNcReferenceDoc() {
        return ncReferenceDoc;
    }

    public void setNcReferenceDoc(String ncReferenceDoc) {
        this.ncReferenceDoc = ncReferenceDoc;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

}
