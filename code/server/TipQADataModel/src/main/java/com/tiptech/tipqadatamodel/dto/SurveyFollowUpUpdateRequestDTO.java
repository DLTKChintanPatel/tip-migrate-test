// LINT_TAG 30BAE1255003A0645E4900AC129ACEA96F8600BF01F523BA0E5BD43172F34E1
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
