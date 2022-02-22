// LINT_TAG E015068D50850D4A204B982928EA9C7368AE74B28E098C3CD6DE5F5A228EAEE4

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class ApqListEscalationRequestDTO extends BaseRequestDTO{
    private String apqNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedAPQStatus;
    private List<String> selectedAPQType;
    private Map<String, Set<String>> supplierSiteCodeMap;


    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedAPQStatus() {
        return selectedAPQStatus;
    }

    public void setSelectedAPQStatus(List<String> selectedAPQStatus) {
        this.selectedAPQStatus = selectedAPQStatus;
    }

    public List<String> getSelectedAPQType() {
        return selectedAPQType;
    }

    public void setSelectedAPQType(List<String> selectedAPQType) {
        this.selectedAPQType = selectedAPQType;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
