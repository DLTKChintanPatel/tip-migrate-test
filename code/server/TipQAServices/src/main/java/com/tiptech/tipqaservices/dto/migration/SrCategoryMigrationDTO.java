// LINT_TAG 18309E187990CF902932D897FF93C651E4AF154549E40F02BF8DEDB1A68318E2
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
