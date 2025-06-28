// LINT_TAG 51320D65D390C618653105AF5D08889B286226E988F77DC425E889B253D79C47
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
