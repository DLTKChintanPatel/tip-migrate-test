/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnDevHistRpt;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class SnProcReportTypeSaveUpdateDeleteRequestDTO extends BaseRequestDTO{
    private SnDevHistRpt snProcRptRec;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;

    public SnDevHistRpt getSnProcRptRec() {
        return snProcRptRec;
    }

    public void setSnProcRptRec(SnDevHistRpt snProcRptRec) {
        this.snProcRptRec = snProcRptRec;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    
    
}
