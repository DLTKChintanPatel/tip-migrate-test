// LINT_TAG 29B632FFBF4B14D84B165519CB1F0D20AE0F6FF16EF8C4AC4106C95280040646
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiMasterSaveUpdateDeleteRequestDTO extends BaseDTO{
    private RiMaster riMaster;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private boolean isReactivating;
    private boolean manufacturerDisabled;
    private boolean partFamilyDisabled;
    private boolean supplierSiteCodeDisabled;
    private boolean partNumberDisabled;

    public RiMaster getRiMaster() {
        return riMaster;
    }

    public void setRiMaster(RiMaster riMaster) {
        this.riMaster = riMaster;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public boolean isIsReactivating() {
        return isReactivating;
    }  

    public boolean isManufacturerDisabled() {
        return manufacturerDisabled;
    }

    public void setManufacturerDisabled(boolean manufacturerDisabled) {
        this.manufacturerDisabled = manufacturerDisabled;
    }

    public boolean isPartFamilyDisabled() {
        return partFamilyDisabled;
    }

    public void setPartFamilyDisabled(boolean partFamilyDisabled) {
        this.partFamilyDisabled = partFamilyDisabled;
    }

    public boolean isSupplierSiteCodeDisabled() {
        return supplierSiteCodeDisabled;
    }

    public void setSupplierSiteCodeDisabled(boolean supplierSiteCodeDisabled) {
        this.supplierSiteCodeDisabled = supplierSiteCodeDisabled;
    }

    public boolean isPartNumberDisabled() {
        return partNumberDisabled;
    }

    public void setPartNumberDisabled(boolean partNumberDisabled) {
        this.partNumberDisabled = partNumberDisabled;
    }
    
    
}
