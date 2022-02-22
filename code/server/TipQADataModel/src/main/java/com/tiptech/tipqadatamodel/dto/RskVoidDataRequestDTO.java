// LINT_TAG 1381B03657EC1CBC82FB8EB1283188D363A083588CB39A5BDE0B910EB066BFD5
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
