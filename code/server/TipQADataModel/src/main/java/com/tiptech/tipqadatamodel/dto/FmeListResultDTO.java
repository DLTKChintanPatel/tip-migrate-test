// LINT_TAG 9B1C110A38DC8EF1FC8FE0588C9B7463066F15B6106FAD1A60459F6A6F6667E2
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class FmeListResultDTO extends FmeRecord {

    private String assignedToName;
    private String authorName;
    private String partDescription;
    private String customerName;
    private String supplierName;
    private Boolean isFmeViewOnly;
    private List<CustomDataDTO> additionalFields;

    public FmeListResultDTO() {
    }

    public FmeListResultDTO(Object [] item, List<SelectDTO> selects) {
        int index = 0;
        this.setFmesn(((BigDecimal) item[index++]).longValue());
        this.setFmenumber((String) item[index++]);
        this.setFmeStatus((String) item[index++]);
        this.setFmeSummary((String) item[index++]);
        this.setFmeDateCreat((Date) item[index++]);
        this.setFmeInspector((String) item[index++]);
        this.setAuthorName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setFmeWhoResp((String) item[index++]);
        this.setAssignedToName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setFmePn((String) item[index++]);
        this.setPartDescription((String) item[index++]);
        this.setFmePnRev((String) item[index++]);
        this.setFmeModelNumber((String) item[index++]);
        this.setCustomerNumber((String) item[index++]);
        this.setCustomerName((String) item[index++]);
        this.setSalesOrderNumber((String) item[index++]);
        this.setSalesOrderLineNumber((String) item[index++]);
        this.setFmeSupplier((String) item[index++]);
        this.setSupplierName((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setFmeSupPn((String) item[index++]);
        this.setFmePo((String) item[index++]);
        this.setFmeLn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReleaseNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setFmeDrawNum((String) item[index++]);
        this.setFmeDrawRev((String) item[index++]);
        this.setFmeContract((String) item[index++]);
        this.setFmeProject((String) item[index++]);
        this.setFmePriority((String) item[index++]);
        this.setFmeProgramcode((String) item[index++]);
        this.setFmePartCriticality((String) item[index++]);
        this.setProductGroup((String) item[index++]);
        this.setProductSubgroup((String) item[index++]);
        this.setMfgPartNumber((String) item[index++]);
        this.setPlanner((String) item[index++]);
        this.setFmeBuyer((String) item[index++]);
        this.setNextEscDate((Date) item[index++]);
        this.setLastEscLoginid((String) item[index++]);
        this.setFmeRev((String) item[index++]);
        this.setFmeType((String) item[index++]);
        this.setTypeRev((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setDueDate((Date) item[index++]);
        this.setOwner((String) item[index++]);
        if ( selects.size() > 0 ) {
            this.additionalFields = new ArrayList<>();
            for ( SelectDTO s : selects ) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(item[index++]);
                additionalFields.add(data);
            }
        }
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public Boolean getFmeViewOnly() {
        return isFmeViewOnly;
    }

    public void setFmeViewOnly(Boolean fmeViewOnly) {
        isFmeViewOnly = fmeViewOnly;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }
}
