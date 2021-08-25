// LINT_TAG 8BE4D887284B3F7DDB37CFB237F47C638E4ACB4D457534C3665B06FCB68ED6D4
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;

import java.util.List;

public class SrCategoryMigrationDTO extends BaseUiLayoutMigrationDTO {
    private SrSetup srSetup;
    private List<SrDelScale> srDelScaleList;
    private List<SrPoScale> srPoScaleList;
    private List<SrNcScale> srNcScaleList;
    private List<SrQicWeights> srQicWeightsList;
    private String commentsMtsnText;

    public SrSetup getSrSetup() {
        return srSetup;
    }

    public void setSrSetup(SrSetup srSetup) {
        this.srSetup = srSetup;
    }

    public List<SrDelScale> getSrDelScaleList() {
        return srDelScaleList;
    }

    public void setSrDelScaleList(List<SrDelScale> srDelScaleList) {
        this.srDelScaleList = srDelScaleList;
    }

    public List<SrPoScale> getSrPoScaleList() {
        return srPoScaleList;
    }

    public void setSrPoScaleList(List<SrPoScale> srPoScaleList) {
        this.srPoScaleList = srPoScaleList;
    }

    public List<SrNcScale> getSrNcScaleList() {
        return srNcScaleList;
    }

    public void setSrNcScaleList(List<SrNcScale> srNcScaleList) {
        this.srNcScaleList = srNcScaleList;
    }

    public List<SrQicWeights> getSrQicWeightsList() {
        return srQicWeightsList;
    }

    public void setSrQicWeightsList(List<SrQicWeights> srQicWeightsList) {
        this.srQicWeightsList = srQicWeightsList;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }
}
