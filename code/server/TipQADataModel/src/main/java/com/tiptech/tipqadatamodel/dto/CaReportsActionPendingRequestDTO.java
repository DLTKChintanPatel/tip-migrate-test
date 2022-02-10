// LINT_TAG 11FAE74A325107A0B5A9EC667711F5186E1870A3837026B73A340F6B841BBF8B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class CaReportsActionPendingRequestDTO extends BaseRequestDTO {
    private String caNumber;
    private String caPn;
    private String caSupplierPn;
    private String caSupplier;    
    private String caWhoResp;
    private BigDecimal caPartStandardCost;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCreatedTo;
    private String caPo;
    private String caCommodity;
    private String caContract;
    private String caProject;
    private String caPriority;
    private String caFactoryCode;
    private String caLocation;
    private String caProgramcode;
    private String customerNumber;
    private String workCenter;
    private String reportOption;
    private String showSqlQuery;
    private String includeInactive;
    private String businessUnit;
    private Long caLn;
    private List<String> caTypes;
    private List<String> caStatus;
    private boolean isReportTypePDF;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public List<String> getCaTypes() {
        return caTypes;
    }

    public void setCaTypes(List<String> caTypes) {
        this.caTypes = caTypes;
    }

    public List<String> getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(List<String> caStatus) {
        this.caStatus = caStatus;
    }

    public Long getCaLn() {
        return caLn;
    }

    public void setCaLn(Long caLn) {
        this.caLn = caLn;
    }

    public boolean isIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        this.isReportTypePDF = isReportTypePDF;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public String getCaSupplierPn() {
        return caSupplierPn;
    }

    public void setCaSupplierPn(String caSupplierPn) {
        this.caSupplierPn = caSupplierPn;
    }

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public BigDecimal getCaPartStandardCost() {
        return caPartStandardCost;
    }

    public void setCaPartStandardCost(BigDecimal caPartStandardCost) {
        this.caPartStandardCost = caPartStandardCost;
    }

    public Date getDateCreatedFrom() {
        return dateCreatedFrom;
    }

    public void setDateCreatedFrom(Date dateCreatedFrom) {
        this.dateCreatedFrom = dateCreatedFrom;
    }

    public Date getDateCreatedTo() {
        return dateCreatedTo;
    }

    public void setDateCreatedTo(Date dateCreatedTo) {
        this.dateCreatedTo = dateCreatedTo;
    }

    public String getCaPo() {
        return caPo;
    }

    public void setCaPo(String caPo) {
        this.caPo = caPo;
    }
    
    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }

    public String getCaContract() {
        return caContract;
    }

    public void setCaContract(String caContract) {
        this.caContract = caContract;
    }

    public String getCaProject() {
        return caProject;
    }

    public void setCaProject(String caProject) {
        this.caProject = caProject;
    }

    public String getCaPriority() {
        return caPriority;
    }

    public void setCaPriority(String caPriority) {
        this.caPriority = caPriority;
    }

    public String getCaFactoryCode() {
        return caFactoryCode;
    }

    public void setCaFactoryCode(String caFactoryCode) {
        this.caFactoryCode = caFactoryCode;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public String getCaProgramcode() {
        return caProgramcode;
    }

    public void setCaProgramcode(String caProgramcode) {
        this.caProgramcode = caProgramcode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(String showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public String getIncludeInactive() {
        return includeInactive;
    }

    public void setIncludeInactive(String includeInactive) {
        this.includeInactive = includeInactive;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
