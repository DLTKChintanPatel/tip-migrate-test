// LINT_TAG E82702893B4522388FDFEED01766D5921CCDB1FC75A4B7BAE3B4DB1A0BB2E03F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;


public class FmeTaskPlanReportDTO extends FmeTaskPlan {
    private String caStatus;
    private String rpnColor;
    private String reEvalRpnColor;

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getRpnColor() {
        return rpnColor;
    }

    public void setRpnColor(String rpnColor) {
        this.rpnColor = rpnColor;
    }

    public String getReEvalRpnColor() {
        return reEvalRpnColor;
    }

    public void setReEvalRpnColor(String reEvalRpnColor) {
        this.reEvalRpnColor = reEvalRpnColor;
    }
}
