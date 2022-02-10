// LINT_TAG C08C875831789F84C37F09C082FE163636567D4CAC84415A9C102243A5C34631
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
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

/**
 *
 * @author tab
 */
public class CaListingReportRequestDTO extends BaseRequestDTO{
    
    private List<String> caTypes;
    private List<String> caStatuses;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date caDateCreatFrom;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date caDateCreatTo;
    private String canumber;
    private String caPo;
    private Long caLn;
    private String caSupplier;
    private String caSupPn;
    private String caPn;
    private String caCommodity;
    private BigDecimal partStdCost;
    private String caWhoResp;
    private String factoryCode;
    private String caLocation;
    private String customerNumber;
    private String caContract;
    private String caProject;
    private String caPriority;
    private String caProgramcode;
    private String workCenter;
    private Map<String, Set<String>> supplierSiteCodeMap;
    
    private boolean showInactiveCaTypes;    
    private boolean showSqlQueryOnReport;
    private String exportType;

    public String getExportType() {
        return exportType;
    }

    public void setExportType(String exportType) {
        this.exportType = exportType;
    }

    public boolean isShowSqlQueryOnReport() {
        return showSqlQueryOnReport;
    }

    public void setShowSqlQueryOnReport(boolean showSqlQueryOnReport) {
        this.showSqlQueryOnReport = showSqlQueryOnReport;
    }

    public List<String> getCaTypes() {
        return caTypes;
    }

    public void setCaTypes(List<String> caTypes) {
        this.caTypes = caTypes;
    }

    public List<String> getCaStatuses() {
        return caStatuses;
    }

    public void setCaStatuses(List<String> caStatuses) {
        this.caStatuses = caStatuses;
    }

    public Date getCaDateCreatFrom() {
        return caDateCreatFrom;
    }

    public void setCaDateCreatFrom(Date caDateCreatFrom) {
        this.caDateCreatFrom = caDateCreatFrom;
    }

    public Date getCaDateCreatTo() {
        return caDateCreatTo;
    }

    public void setCaDateCreatTo(Date caDateCreatTo) {
        this.caDateCreatTo = caDateCreatTo;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaPo() {
        return caPo;
    }

    public void setCaPo(String caPo) {
        this.caPo = caPo;
    }

    public Long getCaLn() {
        return caLn;
    }

    public void setCaLn(Long caLn) {
        this.caLn = caLn;
    }

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public String getCaSupPn() {
        return caSupPn;
    }

    public void setCaSupPn(String caSupPn) {
        this.caSupPn = caSupPn;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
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

    public String getCaProgramcode() {
        return caProgramcode;
    }

    public void setCaProgramcode(String caProgramcode) {
        this.caProgramcode = caProgramcode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public boolean isShowInactiveCaTypes() {
        return showInactiveCaTypes;
    }

    public void setShowInactiveCaTypes(boolean showInactiveCaTypes) {
        this.showInactiveCaTypes = showInactiveCaTypes;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
