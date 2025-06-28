// LINT_TAG 51C315FBA7867553E984F84B5B07719E633754C77873AF5703A071CC3E55C19F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GAppClass;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormSurveyApprovalListResponseDTO extends BaseDTO{
    private List<GAppClass> surveyApprovalList;

    public List<GAppClass> getSurveyApprovalList() {
        return surveyApprovalList;
    }

    public void setSurveyApprovalList(List<GAppClass> surveyApprovalList) {
        this.surveyApprovalList = surveyApprovalList;
    }
}
