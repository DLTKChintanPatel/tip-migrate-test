// LINT_TAG 91A8CF8AF21FE48AF58D179288A2263CB6A1FF7A1D93FD18EA193027EA32A40B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventory;

/**
 *
 * @author rafiul
 */
public class TCMInventorySaveOrUpdateRequestDTO extends BaseRequestDTO {
    private TcmInventory inventory;
    private boolean commentUpdated;
    private String commentText;
    
    private boolean isNew;
    private boolean validationSuppress;
    private boolean acceptedWarn;
    private Long numberOfCopies;
    private boolean manufactureDateValidationIgnored;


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


    
    
}
