// LINT_TAG ACD6190F9AE260333B0DEDABE6B0790F7BE14D7CAA07687D10823E413AD6666D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class SampleMethodToSampleSizeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    private GAqlSampleDTO aqlSample;
    private String planCode;
    private boolean isNew;
    private boolean useHistory;

    public GAqlSampleDTO getAqlSample() {
        return aqlSample;
    }

    public void setAqlSample(GAqlSampleDTO aqlSample) {
        this.aqlSample = aqlSample;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isUseHistory() {
        return useHistory;
    }

    public void setUseHistory(boolean useHistory) {
        this.useHistory = useHistory;
    }
}
