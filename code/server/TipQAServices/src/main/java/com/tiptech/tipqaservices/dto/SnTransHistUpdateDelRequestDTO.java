/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class SnTransHistUpdateDelRequestDTO extends BaseRequestDTO{
    private SnTransHist snTransHistRecord;
    private boolean isDeleting;
    private boolean isUpdating;

    public SnTransHist getSnTransHistRecord() {
        return snTransHistRecord;
    }

    public void setSnTransHistRecord(SnTransHist snTransHistRecord) {
        this.snTransHistRecord = snTransHistRecord;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }
    
    
}
