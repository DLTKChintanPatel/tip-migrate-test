// LINT_TAG A55140583B044D0404FD331CB2B37579D628FD1DA13BDE5D60813546BA96F1B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveDeleteRiCommonCritRequestDTO extends BaseDTO  {
    private RiCommCrit critRecord;
    private String businessUnit;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private List<String> userAcceptedWarnings;

    public RiCommCrit getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(RiCommCrit critRecord) {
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

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getCritRecord() == null ) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() +" \nCriteria Reecord :" + String.valueOf(getCritRecord());
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
