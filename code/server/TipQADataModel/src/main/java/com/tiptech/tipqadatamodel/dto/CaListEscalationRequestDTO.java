// LINT_TAG DF569D56012B19D552D58A85CA330362EA0BCB980E174F1B1034E767CAD3594A

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaListEscalationRequestDTO {
    private String caType;
    private String canumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedNcStatus;
    private List<String> selectedCaType;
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

    public List<String> getSelectedCaType() {
        return selectedCaType;
    }

    public void setSelectedCaType(List<String> selectedCaType) {
        this.selectedCaType = selectedCaType;
    }

    @Override
    public String toString() {
        return "CaListEscalationRequestDTO{" + "caType=" + caType + ", canumber=" + canumber + ", nextEscDate=" + nextEscDate + ", selectedNcStatus=" + selectedNcStatus + ", businessUnit=" + businessUnit + '}';
    }
    
    
    
}
