// LINT_TAG 229780447EA899BD2D1E1404DE7681ED1CDBFC20F67C1FE32F4E096EF70A0728
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Map;
import java.util.Set;

public class ApqVoidDataRequestDTO {

    private String apqNumber;
    private String apqPo;
    private Long apqLn;
    private List<String> apqStatus;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public ApqVoidDataRequestDTO(){}

    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public String getApqPo() {
        return apqPo;
    }

    public void setApqPo(String apqPo) {
        this.apqPo = apqPo;
    }

    public Long getApqLn() {
        return apqLn;
    }

    public void setApqLn(Long apqLn) {
        this.apqLn = apqLn;
    }

    public List<String> getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(List<String> apqStatus) {
        this.apqStatus = apqStatus;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
