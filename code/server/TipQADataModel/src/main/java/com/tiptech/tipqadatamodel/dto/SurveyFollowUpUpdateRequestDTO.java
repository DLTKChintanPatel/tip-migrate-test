// LINT_TAG 6E0FAB47C4B7473FE2490EF97D5B3CA2641094A378FFAD8F2BB92A8A47E8E5A9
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
    private boolean reactivating;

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

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
