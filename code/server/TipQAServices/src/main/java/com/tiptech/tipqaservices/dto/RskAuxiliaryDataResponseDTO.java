// LINT_TAG 2514BDEFAE84172C98A084200F34ADB8D6F926D6A3B9D38630C95C25AAE50401
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskAuxiliaryDataResponseDTO extends BaseDTO {
    private RskPwadmin rskPwadmin;
    private List<GCategory> categoryList;
    private List<GRiskAssessmentLevel> riskAssessmentLevelList;

    public RskPwadmin getRskPwadmin() {
        return rskPwadmin;
    }

    public void setRskPwadmin(RskPwadmin rskPwadmin) {
        this.rskPwadmin = rskPwadmin;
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
