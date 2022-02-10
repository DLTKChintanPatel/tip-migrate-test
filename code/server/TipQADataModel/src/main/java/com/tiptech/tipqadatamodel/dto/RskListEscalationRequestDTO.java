// LINT_TAG 94F17D4A84BCDBA31EEBBF9627BE22E32B67EC0A7BD9009628274B8C1F41E020

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class RskListEscalationRequestDTO extends BaseRequestDTO{
    private String rskNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedRSKStatus;
    private List<String> selectedRSKType;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public String getRskNumber() {
        return rskNumber;
    }

    public void setRskNumber(String rskNumber) {
        this.rskNumber = rskNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedRSKStatus() {
        return selectedRSKStatus;
    }

    public void setSelectedRSKStatus(List<String> selectedRSKStatus) {
        this.selectedRSKStatus = selectedRSKStatus;
    }

    public List<String> getSelectedRSKType() {
        return selectedRSKType;
    }

    public void setSelectedRSKType(List<String> selectedRSKType) {
        this.selectedRSKType = selectedRSKType;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
