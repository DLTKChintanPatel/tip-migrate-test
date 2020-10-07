// LINT_TAG 800E539438285F147CFA44302C9C40F1BF8E91664F496952FDD0EBAC1DBB30BD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqAuxiliaryDataResponseDTO extends BaseDTO {
    private ApqPwadmin apqPwadmin;
    private List<GCategory> categoryList;
    private List<GRiskAssessmentLevel> riskAssessmentLevelList;

    public ApqPwadmin getApqPwadmin() {
        return apqPwadmin;
    }

    public void setApqPwadmin(ApqPwadmin apqPwadmin) {
        this.apqPwadmin = apqPwadmin;
    }

    public List<GCategory> getCategoryList() {
        return categoryList;
    }

    public void setCategoryList(List<GCategory> categoryList) {
        this.categoryList = categoryList;
    }

    public List<GRiskAssessmentLevel> getRiskAssessmentLevelList() {
        return riskAssessmentLevelList;
    }

    public void setRiskAssessmentLevelList(List<GRiskAssessmentLevel> riskAssessmentLevelList) {
        this.riskAssessmentLevelList = riskAssessmentLevelList;
    }
}
