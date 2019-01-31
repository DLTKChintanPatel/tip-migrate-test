// LINT_TAG 3CCBF1AF5F578F577162B154DC878E68537AA7E91B0F1CFA914173C563660560

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiskAssessmentLevelListResponseDTO extends BaseDTO{
    private List<GRiskAssessmentLevel> riskAssessmentLevelList;

    public List<GRiskAssessmentLevel> getRiskAssessmentLevelList() {
        return riskAssessmentLevelList;
    }

    public void setRiskAssessmentLevelList(List<GRiskAssessmentLevel> riskAssessmentLevelList) {
        this.riskAssessmentLevelList = riskAssessmentLevelList;
    }

}
