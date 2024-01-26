// LINT_TAG 6991A37F9986B81C290CF0DD7166A5811C9F5CC5FC41F72CAF3A31B782024A6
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
    private boolean isReactivating;
    private boolean isCreating;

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

    public boolean isIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean isReactivating) {
        this.isReactivating = isReactivating;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setCreating(boolean creating) {
        isCreating = creating;
    }
}
