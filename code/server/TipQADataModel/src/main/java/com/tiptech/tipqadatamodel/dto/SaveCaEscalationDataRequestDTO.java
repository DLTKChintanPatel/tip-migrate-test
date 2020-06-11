// LINT_TAG F5C89F4F3D5A8CAE1B7DB8CA29E8A40FF833EEFDD4E74EC69A9821E14CE8218E

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveCaEscalationDataRequestDTO {
    private Correct correct;
    private List<String> caType;
    private String canumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedNcStatus; //DDD: Need to change name. Do not have time for me to fix everything as nothing was working for April 2019 release.
    private String businessUnit;
    private List<CaTaskPlanDTO> caTaskPlans;

    public Correct getCorrect() {
        return correct;
    }

    public void setCorrect(Correct correct) {
        this.correct = correct;
    }

    public List<String> getCaType() {
        return caType;
    }

    public void setCaType(List<String> caType) {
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

    public List<CaTaskPlanDTO> getCaTaskPlans() {
        return caTaskPlans;
    }

    public void setCaTaskPlans(List<CaTaskPlanDTO> caTaskPlans) {
        this.caTaskPlans = caTaskPlans;
    }
}
