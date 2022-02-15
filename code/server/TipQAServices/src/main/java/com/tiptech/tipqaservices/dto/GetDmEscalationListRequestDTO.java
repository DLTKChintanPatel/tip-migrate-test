// LINT_TAG 99AF185E53EF6A508B3E453AE52597980842AC7055BFF46222A91B9907757473
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class GetDmEscalationListRequestDTO extends BaseRequestDTO {

    private Long dmsn;
    private String dmTypeCode;
    private Date nextEscDateFrom;
    private Date nextEscDateTo;
    private List<String> dmStatusList;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public Date getNextEscDateFrom() {
        return nextEscDateFrom;
    }

    public void setNextEscDateFrom(Date nextEscDateFrom) {
        this.nextEscDateFrom = nextEscDateFrom;
    }

    public Date getNextEscDateTo() {
        return nextEscDateTo;
    }

    public void setNextEscDateTo(Date nextEscDateTo) {
        this.nextEscDateTo = nextEscDateTo;
    }

    public List<String> getDmStatusList() {
        return dmStatusList;
    }

    public void setDmStatusList(List<String> dmStatusList) {
        this.dmStatusList = dmStatusList;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() { return supplierSiteCodeMap; }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) { this.supplierSiteCodeMap = supplierSiteCodeMap; }

}
