// LINT_TAG E6CD9E6D1D0CE560C7D09573428B2FA2410E951995F4DF1AAA36F4B11116D519
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import java.util.List;

/**
 *
 * @author rs
 */
public class SurveyFollowUpListResponseDTO extends BaseDTO{
    private List<TmSurveyFreq> surveyFollowUpList;

    public List<TmSurveyFreq> getSurveyFollowUpList() {
        return surveyFollowUpList;
    }

    public void setSurveyFollowUpList(List<TmSurveyFreq> surveyFollowUpList) {
        this.surveyFollowUpList = surveyFollowUpList;
    }
}
