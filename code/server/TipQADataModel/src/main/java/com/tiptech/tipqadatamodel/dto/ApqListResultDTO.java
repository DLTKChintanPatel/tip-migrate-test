// LINT_TAG BC42AD08D7A08012C38A4968B5D065D0EDE297BB98415C314BB752D5497BA101
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.Date;

public class ApqListResultDTO extends ApqRecord {

    private String assignedToName;
    private String authorName;
    private String partDescription;
    private String customerName;
    private String supplierName;
    private Boolean isApqViewOnly;

    public ApqListResultDTO() {
    }

    public ApqListResultDTO(Object [] item) {
        int index = 0;
        this.setApqsn(((BigDecimal) item[index++]).longValue());
        this.setApqnumber((String) item[index++]);
        this.setApqStatus((String) item[index++]);
        this.setApqSummary((String) item[index++]);
        this.setApqDateCreat((Date) item[index++]);
        this.setApqInspector((String) item[index++]);
        this.setAuthorName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setApqWhoResp((String) item[index++]);
        this.setAssignedToName(StringHelper.getConcatenatedString((String) item[index++], (String) item[index++]));
        this.setApqPn((String) item[index++]);
        this.setPartDescription((String) item[index++]);
        this.setApqPnRev((String) item[index++]);
        this.setApqModelNumber((String) item[index++]);
        this.setCustomerNumber((String) item[index++]);
        this.setCustomerName((String) item[index++]);
        this.setSalesOrderNumber((String) item[index++]);
        this.setSalesOrderLineNumber((String) item[index++]);
        this.setApqSupplier((String) item[index++]);
        this.setSupplierName((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setApqSupPn((String) item[index++]);
        this.setApqPo((String) item[index++]);
        this.setApqLn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setReleaseNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setApqDrawNum((String) item[index++]);
        this.setApqDrawRev((String) item[index++]);
        this.setApqContract((String) item[index++]);
        this.setApqProject((String) item[index++]);
        this.setApqPriority((String) item[index++]);
        this.setApqProgramcode((String) item[index++]);
        this.setApqPartCriticality((String) item[index++]);
        this.setProductGroup((String) item[index++]);
        this.setProductSubgroup((String) item[index++]);
        this.setMfgPartNumber((String) item[index++]);
        this.setPlanner((String) item[index++]);
        this.setApqBuyer((String) item[index++]);
        this.setNextEscDate((Date) item[index++]);
        this.setLastEscLoginid((String) item[index++]);
        this.setApqRev((String) item[index++]);
        this.setApqType((String) item[index++]);
        this.setTypeRev((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setDueDate((Date) item[index++]);
        this.setOwner((String) item[index++]);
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

    public Boolean getApqViewOnly() {
        return isApqViewOnly;
    }

    public void setApqViewOnly(Boolean apqViewOnly) {
        isApqViewOnly = apqViewOnly;
    }
}
