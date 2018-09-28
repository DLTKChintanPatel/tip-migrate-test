// LINT_TAG 7AF34219875FBD57A80D6B74DA51D77E2E1D700D35CD9C767A8E26897AAA7E08

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveEscalationDataRequestDTO {
    private Nonconform nonconform;
    private String ncType;
    private String ncnumber;
    private Date nextEscDate;
    private List<String> selectedNcStatus;
    private String businessUnit;

    public Nonconform getNonconform() {
        return nonconform;
    }

    public void setNonconform(Nonconform nonconform) {
        this.nonconform = nonconform;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedNcStatus() {
        return selectedNcStatus;
    }

    public void setSelectedNcStatus(List<String> selectedNcStatus) {
        this.selectedNcStatus = selectedNcStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    
}
