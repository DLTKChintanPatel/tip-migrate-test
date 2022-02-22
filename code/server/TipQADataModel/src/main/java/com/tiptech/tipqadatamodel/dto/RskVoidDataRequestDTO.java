// LINT_TAG 253958756CC1425441149ACDD70A2B9F168B401C0177FE257BF082ADA0D3A7E9
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Map;
import java.util.Set;

public class RskVoidDataRequestDTO {

    private String rskNumber;
    private String rskPo;
    private Long rskLn;
    private List<String> rskStatus;
    private String partNumber;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public RskVoidDataRequestDTO(){}

    public String getRskNumber() {
        return rskNumber;
    }

    public void setRskNumber(String rskNumber) {
        this.rskNumber = rskNumber;
    }

    public String getRskPo() {
        return rskPo;
    }

    public void setRskPo(String rskPo) {
        this.rskPo = rskPo;
    }

    public Long getRskLn() {
        return rskLn;
    }

    public void setRskLn(Long rskLn) {
        this.rskLn = rskLn;
    }

    public List<String> getRskStatus() {
        return rskStatus;
    }

    public void setRskStatus(List<String> rskStatus) {
        this.rskStatus = rskStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
