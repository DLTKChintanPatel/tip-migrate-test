// LINT_TAG 95397B82C43EDF6A53F09E62B16F0E32976C67E42C1F5621ECB3E8628B3F660A

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class FmeListEscalationRequestDTO extends BaseRequestDTO{
    private String fmeNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedFMEStatus;
    private List<String> selectedFMEType;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public String getFmeNumber() {
        return fmeNumber;
    }

    public void setFmeNumber(String fmeNumber) {
        this.fmeNumber = fmeNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedFMEStatus() {
        return selectedFMEStatus;
    }

    public void setSelectedFMEStatus(List<String> selectedFMEStatus) {
        this.selectedFMEStatus = selectedFMEStatus;
    }

    public List<String> getSelectedFMEType() {
        return selectedFMEType;
    }

    public void setSelectedFMEType(List<String> selectedFMEType) {
        this.selectedFMEType = selectedFMEType;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
