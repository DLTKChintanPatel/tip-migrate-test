// LINT_TAG F04E149F69BC41215478CDCAEE527E0BD0F035ECA4E3A52F809027A694120095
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

import java.math.BigDecimal;
import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
public class AssignedSerialNumberForWorkOrderDTO {
    private String serialNum;
    private String partNumber;
    private String businessUnit;
    private String storedUid;
    private String rawUid;
    private String operator;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date opdatetime;
    private String workOrder;
    private String concatenatedUid;
    private String labelPrinted;
    private String custSerialNumber;
    private String project;
    private String contract;
    private Long contractLine;
    private String assetId;
    private String customerNumber;
    private String locateCode;
    private String configCreated;
    private String itemType;
    private String partDesc;
    private boolean isScrapped;
    private Long gSerialAssignPk;

    public AssignedSerialNumberForWorkOrderDTO(Object[] element, boolean setGSerialAssignPk) {
        this.serialNum = (String)element[0];
        this.partNumber = (String)element[1];
        this.businessUnit = (String)element[2];
        this.storedUid = (String)element[3];
        this.rawUid = (String)element[4];
        this.operator = (String)element[5];
        this.opdatetime = (!isNull(element[6]))? ((Date)element[6]): null;
        this.workOrder = (String)element[7];
        this.concatenatedUid = (String)element[8];
        this.labelPrinted = (String)element[9];
        this.custSerialNumber = (String)element[10];
        this.project = (String)element[11];
        this.contract = (String)element[12];
        this.contractLine = (!isNull(element[13]))? ((BigDecimal)element[13]).longValueExact() : 0;
        this.assetId = (String)element[14];
        this.customerNumber = (String)element[15];
        this.locateCode = (String)element[16];
        this.configCreated = String.valueOf(element[17]); // Oracle is tossing java.lang.Character cannot be cast to java.lang.String error coming from GSerialAssignDAO
        this.itemType = !isNullorEmpty((String)element[18])? getIemTypeString((String)element[18]) : "";
        this.partDesc = (String)element[19];
        if (setGSerialAssignPk) {
            this.gSerialAssignPk = ( element[20] == null ) ? null : ((BigDecimal) element[20]).longValue();
        }
    }
    
    private String getIemTypeString(String itemTypeChar){
        switch(itemTypeChar){
            case "E":
                return "Engineering";
            case "M":
                return "Manufacturing";
            case "P":
                return "Phantom";
            default :
                return "";
        }
    }
    
    

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getLabelPrinted() {
        return labelPrinted;
    }

    public void setLabelPrinted(String labelPrinted) {
        this.labelPrinted = labelPrinted;
    }

    public String getCustSerialNumber() {
        return custSerialNumber;
    }

    public void setCustSerialNumber(String custSerialNumber) {
        this.custSerialNumber = custSerialNumber;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public Long getContractLine() {
        return contractLine;
    }

    public void setContractLine(Long contractLine) {
        this.contractLine = contractLine;
    }

    public String getAssetId() {
        return assetId;
    }

    public void setAssetId(String assetId) {
        this.assetId = assetId;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getConfigCreated() {
        return configCreated;
    }

    public void setConfigCreated(String configCreated) {
        this.configCreated = configCreated;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public boolean isIsScrapped() {
        return isScrapped;
    }

    public void setIsScrapped(boolean isScrapped) {
        this.isScrapped = isScrapped;
    }

    public Long getgSerialAssignPk() { return gSerialAssignPk; }

    public void setgSerialAssignPk(Long gSerialAssignPk) { this.gSerialAssignPk = gSerialAssignPk; }
}
