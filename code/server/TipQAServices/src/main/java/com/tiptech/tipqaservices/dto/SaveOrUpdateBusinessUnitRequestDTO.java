// LINT_TAG 1101586A71F23C269DAA049E746531A98AF1EE727A6C918005C1B7C033BFE0B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class SaveOrUpdateBusinessUnitRequestDTO extends BaseDTO{
    private GBusinessUnit businessUnitObj;
    private BusinessUnitDTO businessUnitResponseObj;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;

    public GBusinessUnit getBusinessUnitObj() {
        return businessUnitObj;
    }

    public void setBusinessUnitObj(GBusinessUnit businessUnitObj) {
        this.businessUnitObj = businessUnitObj;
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

    public BusinessUnitDTO getBusinessUnitResponseObj() {
        return businessUnitResponseObj;
    }

    public void setBusinessUnitResponseObj(BusinessUnitDTO businessUnitResponseObj) {
        this.businessUnitResponseObj = businessUnitResponseObj;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    
    
    
}
