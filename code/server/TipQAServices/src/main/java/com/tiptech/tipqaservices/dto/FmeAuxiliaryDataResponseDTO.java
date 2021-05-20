// LINT_TAG C6B2B1DE486B7C3908939B8D2A01DE1DBC52DC6B2DC0EE5FDF69858EA1E68A45
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeAuxiliaryDataResponseDTO extends BaseDTO {
    private FmePwadmin fmePwadmin;
    private List<GCategory> categoryList;
    private List<GRiskAssessmentLevel> riskAssessmentLevelList;

    public FmePwadmin getFmePwadmin() {
        return fmePwadmin;
    }

    public void setFmePwadmin(FmePwadmin fmePwadmin) {
        this.fmePwadmin = fmePwadmin;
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
