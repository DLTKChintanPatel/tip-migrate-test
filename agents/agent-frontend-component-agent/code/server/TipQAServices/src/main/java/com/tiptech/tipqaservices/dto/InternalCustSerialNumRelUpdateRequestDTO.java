/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class InternalCustSerialNumRelUpdateRequestDTO extends BaseRequestDTO{
    private GSerialAssign gSerialAssignRecord;
    private boolean isUpdating;
    private boolean isCreating;
    private boolean isDeleting;
    private String fromScreen;

    public GSerialAssign getgSerialAssignRecord() {
        return gSerialAssignRecord;
    }

    public void setgSerialAssignRecord(GSerialAssign gSerialAssignRecord) {
        this.gSerialAssignRecord = gSerialAssignRecord;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getFromScreen() {
        return fromScreen;
    }

    public void setFromScreen(String fromScreen) {
        this.fromScreen = fromScreen;
    }
    
    
    
}
