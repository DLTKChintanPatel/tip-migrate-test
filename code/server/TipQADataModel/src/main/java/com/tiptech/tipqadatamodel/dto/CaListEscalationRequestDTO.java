// LINT_TAG 62C2C02C717115981BDCCBE7E83DBEEDECB3E8C484DFD74D465867E6B0756F81

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaListEscalationRequestDTO {
    private String caType;
    private String canumber;
    private Date nextEscDate;
    private List<String> selectedNcStatus;
    private String businessUnit;

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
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

    @Override
    public String toString() {
        return "CaListEscalationRequestDTO{" + "caType=" + caType + ", canumber=" + canumber + ", nextEscDate=" + nextEscDate + ", selectedNcStatus=" + selectedNcStatus + ", businessUnit=" + businessUnit + '}';
    }
    
    
    
}
