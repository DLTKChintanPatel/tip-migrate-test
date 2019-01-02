// LINT_TAG 1A66B60456CEC5FAE5E1ED196A16EA6D240E645EC550520F2B20660BAFC32121
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;

/**
 *
 * @author rs
 */
public class SurveyFollowUpUpdateRequestDTO extends BaseRequestDTO{
    private TmSurveyFreq surveyFollowUpRecord;
    private boolean isNew;

    public TmSurveyFreq getSurveyFollowUpRecord() {
        return surveyFollowUpRecord;
    }

    public void setSurveyFollowUpRecord(TmSurveyFreq surveyFollowUpRecord) {
        this.surveyFollowUpRecord = surveyFollowUpRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
