/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class TraceElementStatusUpdateDeleteRequestDTO extends BaseRequestDTO{
    private SnTransCurr snTransCurr;
    private boolean isDeleting;
    private boolean isUpdating;

    public SnTransCurr getSnTransCurr() {
        return snTransCurr;
    }

    public void setSnTransCurr(SnTransCurr snTransCurr) {
        this.snTransCurr = snTransCurr;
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
