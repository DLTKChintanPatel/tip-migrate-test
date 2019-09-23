// LINT_TAG 6081AEB22D21E7A55577041F0F9068D40B9219C4BA9056606A0AB0F73DD75EC8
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


    
    
}
