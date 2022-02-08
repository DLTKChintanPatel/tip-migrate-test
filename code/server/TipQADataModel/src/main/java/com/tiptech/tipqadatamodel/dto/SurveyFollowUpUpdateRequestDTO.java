// LINT_TAG 83E8032E2E7604C671F2062592148F5BEFFB4738D76CB3D18B29959BF8DEC2A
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
    private boolean isReactivating;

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

    public boolean getIsReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        isReactivating = reactivating;
    }
}
