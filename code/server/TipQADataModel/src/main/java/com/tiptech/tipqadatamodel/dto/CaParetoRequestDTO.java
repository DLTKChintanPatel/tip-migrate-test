// LINT_TAG E94AEE5ACA0CA53992B9F49DA2C0473F9898DB3B8924FE1C3E3AE1EE93595A8A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author rs
 */
public class CaParetoRequestDTO extends BaseRequestDTO{
    
    //nonconformTable
    private List<String> caType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    private String caNumber;
    private String caPn;
    private String caCommodity;
    private String caLocation;
    private String caWhoResp;
    private String caDeptResp;
    private String caRecNum;
    private String caPo;
    private Long caLn;
    private String caSupplier;
    private String caFactoryCode;
    private String customerNumber;
    
    private String caContract;
    private String caProject;
    private String caPriority;
    private String caProgramcode;
    private String workCenter;
    private List<String> caStatus;
    private Map<String, Set<String>> supplierSiteCodeMap;

    private Long minPareto;
    
    //report options
    private String paretoOption;
    private String groupBy;
    
    private boolean showBlank;
//    private String includeInactive;
    private String dateTo;
    private String dateFrom;

    public List<String> getCaType() {
        return caType;
    }

    public void setCaType(List<String> caType) {
        this.caType = caType;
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

    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public String getCaDeptResp() {
        return caDeptResp;
    }

    public void setCaDeptResp(String caDeptResp) {
        this.caDeptResp = caDeptResp;
    }

    public String getCaRecNum() {
        return caRecNum;
    }

    public void setCaRecNum(String caRecNum) {
        this.caRecNum = caRecNum;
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

    public String getCaFactoryCode() {
        return caFactoryCode;
    }

    public void setCaFactoryCode(String caFactoryCode) {
        this.caFactoryCode = caFactoryCode;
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

    public List<String> getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(List<String> caStatus) {
        this.caStatus = caStatus;
    }

    public Long getMinPareto() {
        return minPareto;
    }

    public void setMinPareto(Long minPareto) {
        this.minPareto = minPareto;
    }

    public String getParetoOption() {
        return paretoOption;
    }

    public void setParetoOption(String paretoOption) {
        this.paretoOption = paretoOption;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public boolean isShowBlank() {
        return showBlank;
    }

    public void setShowBlank(boolean showBlank) {
        this.showBlank = showBlank;
    }

//    public String getIncludeInactive() {
//        return includeInactive;
//    }
//
//    public void setIncludeInactive(String includeInactive) {
//        this.includeInactive = includeInactive;
//    }

    public String getDateTo() {
        return dateTo;
    }

    public void setDateTo(String dateTo) {
        this.dateTo = dateTo;
    }

    public String getDateFrom() {
        return dateFrom;
    }

    public void setDateFrom(String dateFrom) {
        this.dateFrom = dateFrom;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
