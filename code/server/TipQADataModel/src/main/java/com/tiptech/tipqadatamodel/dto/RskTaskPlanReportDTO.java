// LINT_TAG F104FB59F791C53C61D4013B51CC0EAE6BC380D845EFA79E044578F3E0F83AB9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskTaskPlan;


public class RskTaskPlanReportDTO extends RskTaskPlan {
    private String caStatus;
    private String riskRatioColor;
    private String reEvalRiskRatioColor;

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getRiskRatioColor() {
        return riskRatioColor;
    }

    public void setRiskRatioColor(String riskRatioColor) {
        this.riskRatioColor = riskRatioColor;
    }

    public String getReEvalRiskRatioColor() {
        return reEvalRiskRatioColor;
    }

    public void setReEvalRiskRatioColor(String reEvalRiskRatioColor) {
        this.reEvalRiskRatioColor = reEvalRiskRatioColor;
    }
}
