// LINT_TAG CC7321853F9D9763404DC33A252B1CA327D651945ADB1BB677EF601BC01D48ED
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
