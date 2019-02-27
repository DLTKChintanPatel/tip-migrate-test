/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class StandaloneTcCreateRequestDTO {
    private String workOrder;
    private String ulReceiverNumber;
    private String ulPartNumber;
    private String ulPartRevision;
    private String ulSerialNumber;
//    private List<String> serialNumberList;
    private BigDecimal quantity;
    private String ulLotCode;
    private String ulDateCode;
    private String ulHeatCode;
    private String ulTraceCode;
    private String useTraceBom;
    private String usePickList;
    private String ulOperation;
    private String upperLevelComments;
    private String loginId;
    private String businessUnit;
    private boolean userAcceptedAllWarnings;
//    private boolean skipOperationCodeValidation;
//    private boolean skipBomUpperLevelValidation;
//    private boolean skipSerialPartValidation;
//    private List<String> serialListToSkipValidation;
    private boolean onlyCreateSNUpper;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlPartRevision() {
        return ulPartRevision;
    }

    public void setUlPartRevision(String ulPartRevision) {
        this.ulPartRevision = ulPartRevision;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public String getUlDateCode() {
        return ulDateCode;
    }

    public void setUlDateCode(String ulDateCode) {
        this.ulDateCode = ulDateCode;
    }

    public String getUlHeatCode() {
        return ulHeatCode;
    }

    public void setUlHeatCode(String ulHeatCode) {
        this.ulHeatCode = ulHeatCode;
    }

    public String getUlTraceCode() {
        return ulTraceCode;
    }

    public void setUlTraceCode(String ulTraceCode) {
        this.ulTraceCode = ulTraceCode;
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

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public String getUpperLevelComments() {
        return upperLevelComments;
    }

    public void setUpperLevelComments(String upperLevelComments) {
        this.upperLevelComments = upperLevelComments;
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

    public boolean isOnlyCreateSNUpper() {
        return onlyCreateSNUpper;
    }

    public void setOnlyCreateSNUpper(boolean onlyCreateSNUpper) {
        this.onlyCreateSNUpper = onlyCreateSNUpper;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }
    
    
    
}
