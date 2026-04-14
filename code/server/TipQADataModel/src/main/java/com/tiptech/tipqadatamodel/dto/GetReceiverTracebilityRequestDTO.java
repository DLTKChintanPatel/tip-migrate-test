/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcMultipleReceivers;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetReceiverTracebilityRequestDTO {
    private String businessUnit;
    private String receiverNum;
    private boolean isLotControlled;
    private boolean isSerialized;
    private boolean isLotAndSerialized;
    private long ncsn;
    private String modLinkFrom;
    private Nonconform ncRecord;
    private List<NcMultipleReceivers> ncMultipleReceiverList;
    private BigDecimal newAssociatedReceiverLotQty;

    public BigDecimal getNewAssociatedReceiverLotQty() {
        return newAssociatedReceiverLotQty;
    }

    public void setNewAssociatedReceiverLotQty(BigDecimal newAssociatedReceiverLotQty) {
        this.newAssociatedReceiverLotQty = newAssociatedReceiverLotQty;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public boolean isIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(boolean isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public boolean isIsLotAndSerialized() {
        return isLotAndSerialized;
    }

    public void setIsLotAndSerialized(boolean isLotAndSerialized) {
        this.isLotAndSerialized = isLotAndSerialized;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public List<NcMultipleReceivers> getNcMultipleReceiverList() {
        return ncMultipleReceiverList;
    }

    public void setNcMultipleReceiverList(List<NcMultipleReceivers> ncMultipleReceiverList) {
        this.ncMultipleReceiverList = ncMultipleReceiverList;
    }

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
