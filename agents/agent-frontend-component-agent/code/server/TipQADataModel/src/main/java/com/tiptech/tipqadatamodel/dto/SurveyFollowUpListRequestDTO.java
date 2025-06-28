// LINT_TAG A6714FE5A7C9365DD3C984B16609E480DC03373D2CCFC244BB7A8A4B60D23A6A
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
public class SurveyFollowUpListRequestDTO extends BaseRequestDTO{
    private String surveyFreq;
    private String surveyFreqDesc;

    public String getSurveyFreq() {
        return surveyFreq;
    }

    public void setSurveyFreq(String surveyFreq) {
        this.surveyFreq = surveyFreq;
    }

    public String getSurveyFreqDesc() {
        return surveyFreqDesc;
    }

    public void setSurveyFreqDesc(String surveyFreqDesc) {
        this.surveyFreqDesc = surveyFreqDesc;
    }
    
}
