/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author rs
 */
public class NcParetoRequestDTO extends BaseRequestDTO{
    
    //nonconformTable
    private List<String> ncType;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    private String ncNumber;
    private String ncPn;
    private String ncCommodity;
    private String ncLocation;
    private String whoModified;
    private String ncDeptResp;
    private String ncRecNum;
    private String ncPo;
    private Long ncLn;
    private String ncSupplier;
    private String ncFactoryCode;
    private String customerNumber;
    private String operationCode;
    
    private String ncContract;
    private String ncProject;
    private String ncPriority;
    private String ncProgramcode;
    private String workOrder;
    private String workCenter;
    private String processCode;
    private List<String> ncStatus;
    
    private Long minPareto;
    

    //nclineD
    private String lineDefectCode;
    private String lineDefectLocation;
    private String lineDispositionCode;
    private String lineCauseCode;
    private String lineComplaintCode;
    private String lineProcessCode;
    private String lineSubassy;
    
    //report options
    private String reportOption;
    private String reportStyle;
    private String paretoOption;
    private String groupBy;
    
    private String showBlank;
    private String includeInactive;
    private String showSql;
    private String dateTo;
    private String dateFrom;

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

    public List<String> getNcType() {
        return ncType;
    }

    public void setNcType(List<String> ncType) {
        this.ncType = ncType;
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

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getNcDeptResp() {
        return ncDeptResp;
    }

    public void setNcDeptResp(String ncDeptResp) {
        this.ncDeptResp = ncDeptResp;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getNcContract() {
        return ncContract;
    }

    public void setNcContract(String ncContract) {
        this.ncContract = ncContract;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }

    public String getNcPriority() {
        return ncPriority;
    }

    public void setNcPriority(String ncPriority) {
        this.ncPriority = ncPriority;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public List<String> getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(List<String> ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Long getMinPareto() {
        return minPareto;
    }

    public void setMinPareto(Long minPareto) {
        this.minPareto = minPareto;
    }

    public String getLineDefectCode() {
        return lineDefectCode;
    }

    public void setLineDefectCode(String lineDefectCode) {
        this.lineDefectCode = lineDefectCode;
    }

    public String getLineDefectLocation() {
        return lineDefectLocation;
    }

    public void setLineDefectLocation(String lineDefectLocation) {
        this.lineDefectLocation = lineDefectLocation;
    }

    public String getLineDispositionCode() {
        return lineDispositionCode;
    }

    public void setLineDispositionCode(String lineDispositionCode) {
        this.lineDispositionCode = lineDispositionCode;
    }

    public String getLineCauseCode() {
        return lineCauseCode;
    }

    public void setLineCauseCode(String lineCauseCode) {
        this.lineCauseCode = lineCauseCode;
    }

    public String getLineComplaintCode() {
        return lineComplaintCode;
    }

    public void setLineComplaintCode(String lineComplaintCode) {
        this.lineComplaintCode = lineComplaintCode;
    }

    public String getLineProcessCode() {
        return lineProcessCode;
    }

    public void setLineProcessCode(String lineProcessCode) {
        this.lineProcessCode = lineProcessCode;
    }

    public String getLineSubassy() {
        return lineSubassy;
    }

    public void setLineSubassy(String lineSubassy) {
        this.lineSubassy = lineSubassy;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public String getReportStyle() {
        return reportStyle;
    }

    public void setReportStyle(String reportStyle) {
        this.reportStyle = reportStyle;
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

    public String getShowBlank() {
        return showBlank;
    }

    public void setShowBlank(String showBlank) {
        this.showBlank = showBlank;
    }

    public String getIncludeInactive() {
        return includeInactive;
    }

    public void setIncludeInactive(String includeInactive) {
        this.includeInactive = includeInactive;
    }

    public String getShowSql() {
        return showSql;
    }

    public void setShowSql(String showSql) {
        this.showSql = showSql;
    }
       
}
