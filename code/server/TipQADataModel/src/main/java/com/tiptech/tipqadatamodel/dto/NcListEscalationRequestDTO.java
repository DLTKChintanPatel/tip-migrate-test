// LINT_TAG 66272D05E0391221C08D21370BD0BFC1FBEA24A138DE8D43B3BD8FF3F57A7622

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class NcListEscalationRequestDTO {
    private String ncType;
    private String ncnumber;
    private Date nextEscDate;
    private List<String> selectedNcStatus;
    private String businessUnit;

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
