// LINT_TAG B182E13437C3D74AD9F7CEE57EB5338EDAF44EE479D832571BA4EA48760C926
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
public class SurveyFollowUpUpdateResponseDTO extends BaseDTO{
    private TmSurveyFreq surveyFollowUpRecord;

    public TmSurveyFreq getSurveyFollowUpRecord() {
        return surveyFollowUpRecord;
    }

    public void setSurveyFollowUpRecord(TmSurveyFreq surveyFollowUpRecord) {
        this.surveyFollowUpRecord = surveyFollowUpRecord;
    }
}
