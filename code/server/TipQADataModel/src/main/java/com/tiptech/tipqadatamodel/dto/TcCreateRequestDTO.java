// LINT_TAG 4E53F8E8D811087FE11BD75736F4BADA161B492BC256918A55886F445D184CFD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;


public class TcCreateRequestDTO {
    
    private String workOrder;
    private String partNumber;
    private String partRevision;
    private String serialNumber;
    private List<String> serialNumberList;
    private BigDecimal quantity;
    private String lotCode;
    private String dateCode;
    private String heatCode;
    private String traceCode;
    private String useTraceBom;
    private String usePickList;
    private String operationCode;
    private String ulComments;
    private String loginId;
    private String businessUnit;
    private boolean skipOperationCodeValidation;
    private boolean skipBomUpperLevelValidation;
    private boolean skipSerialPartValidation;
    private List<String> serialListToSkipValidation;
    private boolean onlyCreateSNUpper;
    private String receiverNum;
    private boolean isLotCode;
    private String inventoryItemNumber;
    private Long ipsn;

    public boolean isIsLotCode() {
        return isLotCode;
    }

    public void setIsLotCode(boolean isLotCode) {
        this.isLotCode = isLotCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public List<String> getSerialNumberList() {
        return serialNumberList;
    }

    public void setSerialNumberList(List<String> serialNumberList) {
        this.serialNumberList = serialNumberList;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getUseTraceBom() {
        return useTraceBom;
    }

    public void setUseTraceBom(String useTraceBom) {
        this.useTraceBom = useTraceBom;
    }

    public String getUsePickList() {
        return usePickList;
    }

    public void setUsePickList(String usePickList) {
        this.usePickList = usePickList;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getUlComments() {
        return ulComments;
    }

    public void setUlComments(String ulComments) {
        this.ulComments = ulComments;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isSkipOperationCodeValidation() {
        return skipOperationCodeValidation;
    }

    public void setSkipOperationCodeValidation(boolean skipOperationCodeValidation) {
        this.skipOperationCodeValidation = skipOperationCodeValidation;
    }

    public boolean isSkipBomUpperLevelValidation() {
        return skipBomUpperLevelValidation;
    }

    public void setSkipBomUpperLevelValidation(boolean skipBomUpperLevelValidation) {
        this.skipBomUpperLevelValidation = skipBomUpperLevelValidation;
    }

    public boolean isSkipSerialPartValidation() {
        return skipSerialPartValidation;
    }

    public void setSkipSerialPartValidation(boolean skipSerialPartValidation) {
        this.skipSerialPartValidation = skipSerialPartValidation;
    }

    public List<String> getSerialListToSkipValidation() {
        return serialListToSkipValidation;
    }

    public void setSerialListToSkipValidation(List<String> serialListToSkipValidation) {
        this.serialListToSkipValidation = serialListToSkipValidation;
    }

    public boolean isOnlyCreateSNUpper() {
        return onlyCreateSNUpper;
    }

    public void setOnlyCreateSNUpper(boolean onlyCreateSNUpper) {
        this.onlyCreateSNUpper = onlyCreateSNUpper;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || getPartNumber() == null) {
            String message = "Traceable Configuration Create request expects a value for the following : \nReceived the values :Business Unit : " + getBusinessUnit()
                   + "\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
