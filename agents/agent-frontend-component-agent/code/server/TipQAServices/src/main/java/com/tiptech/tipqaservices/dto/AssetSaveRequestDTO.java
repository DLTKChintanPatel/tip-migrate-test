/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Date;

/**
 *
 * @author mob
 */
public class AssetSaveRequestDTO extends BaseRequestDTO {
    
    private String locationCode;
    private String toolNum;
    private String requestingEmployee;
    private String gtStatusCode;
    private String toolCriticality;
    private Long priority;
    private String stockRoomLocation;
    private Date dueDate;
    
    private String checkInComment;
    
    private String loginId;
    private EnumTypes.ASSET_TRANSACTION_TYPE transactionType;

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getRequestingEmployee() {
        return requestingEmployee;
    }

    public void setRequestingEmployee(String requestingEmployee) {
        this.requestingEmployee = requestingEmployee;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getToolCriticality() {
        return toolCriticality;
    }

    public void setToolCriticality(String toolCriticality) {
        this.toolCriticality = toolCriticality;
    }

    public Long getPriority() {
        return priority;
    }

    public void setPriority(Long priority) {
        this.priority = priority;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getCheckInComment() {
        return checkInComment;
    }

    public void setCheckInComment(String checkInComment) {
        this.checkInComment = checkInComment;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public EnumTypes.ASSET_TRANSACTION_TYPE getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(EnumTypes.ASSET_TRANSACTION_TYPE transactionType) {
        this.transactionType = transactionType;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    @Override
    public String toString() {
        return "AssetSaveRequestDTO{" + "locationCode=" + locationCode + ", toolNum=" + toolNum + ", requestingEmployee=" + requestingEmployee + ", gtStatusCode=" + gtStatusCode + ", toolCriticality=" + toolCriticality + ", priority=" + priority + ", stockRoomLocation=" + stockRoomLocation + ", checkInComment=" + checkInComment + ", loginId=" + loginId + ", transactionType=" + transactionType + '}';
    }

}
