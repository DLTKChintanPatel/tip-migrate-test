// LINT_TAG 60D6656DFCE15863A54E2908B74E98801C2115764594D20A90BD19C875B825AF
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.FmeApprovals;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;

import java.util.List;

public class FmeTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private FmeType fmeType;
    private List<FmeApprovals> fmeApprovalsList;
    private List<FmeTypeCaTypeRel> fmeTypeCaTypeRelList;
    private List<FmeTypeRptTypeRel> fmeTypeRptTypeRelList;
    private String commentsMtsnText;

    public FmeType getFmeType() {
        return fmeType;
    }

    public void setFmeType(FmeType fmeType) {
        this.fmeType = fmeType;
    }

    public List<FmeApprovals> getFmeApprovalsList() {
        return fmeApprovalsList;
    }

    public void setFmeApprovalsList(List<FmeApprovals> fmeApprovalsList) {
        this.fmeApprovalsList = fmeApprovalsList;
    }

    public List<FmeTypeCaTypeRel> getFmeTypeCaTypeRelList() {
        return fmeTypeCaTypeRelList;
    }

    public void setFmeTypeCaTypeRelList(List<FmeTypeCaTypeRel> fmeTypeCaTypeRelList) {
        this.fmeTypeCaTypeRelList = fmeTypeCaTypeRelList;
    }

    public List<FmeTypeRptTypeRel> getFmeTypeRptTypeRelList() {
        return fmeTypeRptTypeRelList;
    }

    public void setFmeTypeRptTypeRelList(List<FmeTypeRptTypeRel> fmeTypeRptTypeRelList) {
        this.fmeTypeRptTypeRelList = fmeTypeRptTypeRelList;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }
}
