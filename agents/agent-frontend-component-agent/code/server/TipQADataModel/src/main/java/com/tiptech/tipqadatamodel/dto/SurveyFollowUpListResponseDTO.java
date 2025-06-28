// LINT_TAG 7D2E8B69F26A0CC68C6E13991564C4CFD087D69D7AEFBE26F5797B385BC9EFA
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
