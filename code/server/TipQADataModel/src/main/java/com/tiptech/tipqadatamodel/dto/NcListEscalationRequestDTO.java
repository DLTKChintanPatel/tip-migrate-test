// LINT_TAG E9CC6D46310C505DD1D6A9ABBA22CEC349445B97479A4888B51B4261ADE8D80E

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
