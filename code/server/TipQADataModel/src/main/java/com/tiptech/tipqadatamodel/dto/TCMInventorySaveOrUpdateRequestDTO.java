// LINT_TAG 3DF4D2041E876E095640E7432619D2189BCF547711CF32B6EBFCF9C18F7FB2C8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.tiptech.tipqadatamodel.domain.TcmInventory;

import java.util.List;
import java.util.Set;

/**
 *
 * @author rafiul
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class TCMInventorySaveOrUpdateRequestDTO extends BaseRequestDTO {
    private TcmInventory inventory;
    private boolean commentUpdated;
    private String commentText;
    
    private boolean isNew;
    private boolean validationSuppress;
    private boolean acceptedWarn;
    private Long numberOfCopies;
    private boolean manufactureDateValidationIgnored;
    private boolean fromAPI;
    private List<CopyInventoryRecordDTO> copyInventoryRecordList;
    private Boolean updateQtySn;
    private String reasonCode;
    private String reasonForAdjustmentText;
    @JsonIgnore
    private Set<String> inventoryPresentFields;


    public TCMInventorySaveOrUpdateRequestDTO() {
    }

    public TCMInventorySaveOrUpdateRequestDTO(TcmInventory inventory, boolean commentUpdated, String commentText, boolean isNew) {
        this.inventory = inventory;
        this.commentUpdated = commentUpdated;
        this.commentText = commentText;
        this.isNew = isNew;
    }

    public TcmInventory getInventory() {
        return inventory;
    }

    public void setInventory(TcmInventory inventory) {
        this.inventory = inventory;
    }

    public boolean isCommentUpdated() {
        return commentUpdated;
    }

    public void setCommentUpdated(boolean commentUpdated) {
        this.commentUpdated = commentUpdated;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isValidationSuppress() {
        return validationSuppress;
    }

    public void setValidationSuppress(boolean validationSuppress) {
        this.validationSuppress = validationSuppress;
    }

    public boolean isAcceptedWarn() {
        return acceptedWarn;
    }

    public void setAcceptedWarn(boolean acceptedWarn) {
        this.acceptedWarn = acceptedWarn;
    }

    public Long getNumberOfCopies() {
        return numberOfCopies;
    }

    public void setNumberOfCopies(Long numberOfCopies) {
        this.numberOfCopies = numberOfCopies;
    }

    public boolean isManufactureDateValidationIgnored() {
        return manufactureDateValidationIgnored;
    }

    public void setManufactureDateValidationIgnored(boolean manufactureDateValidationIgnored) {
        this.manufactureDateValidationIgnored = manufactureDateValidationIgnored;
    }

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }

    public boolean isFromAPI() {
        return fromAPI;
    }

    public void setFromAPI(boolean fromAPI) {
        this.fromAPI = fromAPI;
    }

    public List<CopyInventoryRecordDTO> getCopyInventoryRecordList() {
        return copyInventoryRecordList;
    }

    public void setCopyInventoryRecordList(List<CopyInventoryRecordDTO> copyInventoryRecordList) {
        this.copyInventoryRecordList = copyInventoryRecordList;
    }

    public Boolean getUpdateQtySn() {
        return updateQtySn;
    }

    public void setUpdateQtySn(Boolean updateQtySn) {
        this.updateQtySn = updateQtySn;
    }

    public String getReasonCode() {
        return reasonCode;
    }

    public void setReasonCode(String reasonCode) {
        this.reasonCode = reasonCode;
    }
    
    public String getReasonForAdjustmentText() {
        return reasonForAdjustmentText;
    }
    
    public void setReasonForAdjustmentText(String reasonForAdjustmentText) {
        this.reasonForAdjustmentText = reasonForAdjustmentText;
    }

    public Set<String> getInventoryPresentFields() {
        return inventoryPresentFields;
    }

    public void setInventoryPresentFields(Set<String> inventoryPresentFields) {
        this.inventoryPresentFields = inventoryPresentFields;
    }
}
