// LINT_TAG B941C7BF6C841DFF53C583AD81C89A52BFBD376E7918C574C6836D5AF4C7BDB6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveDeleteRiSpecCritRequestDTO extends BaseDTO{
    private RiCriteria critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private List<String> userAcceptedWarnings;

    public RiCriteria getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(RiCriteria critRecord) {
        this.critRecord = critRecord;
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

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }
    
    
}
