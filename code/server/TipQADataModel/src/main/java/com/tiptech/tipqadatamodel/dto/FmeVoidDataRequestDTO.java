// LINT_TAG 22BCFD6080B6D4703B0200703C2854E92A1F8ED4250515676B92329CF6E6B23B
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Map;
import java.util.Set;

public class FmeVoidDataRequestDTO {

    private String fmeNumber;
    private String fmePn;
    private String fmePo;
    private Long fmeLn;
    private List<String> fmeStatus;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public FmeVoidDataRequestDTO(){}

    public String getFmeNumber() {
        return fmeNumber;
    }

    public void setFmeNumber(String fmeNumber) {
        this.fmeNumber = fmeNumber;
    }

    public String getFmePn() {
        return fmePn;
    }

    public void setFmePn(String fmePn) {
        this.fmePn = fmePn;
    }

    public String getFmePo() {
        return fmePo;
    }

    public void setFmePo(String fmePo) {
        this.fmePo = fmePo;
    }

    public Long getFmeLn() {
        return fmeLn;
    }

    public void setFmeLn(Long fmeLn) {
        this.fmeLn = fmeLn;
    }

    public List<String> getFmeStatus() {
        return fmeStatus;
    }

    public void setFmeStatus(List<String> fmeStatus) {
        this.fmeStatus = fmeStatus;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
