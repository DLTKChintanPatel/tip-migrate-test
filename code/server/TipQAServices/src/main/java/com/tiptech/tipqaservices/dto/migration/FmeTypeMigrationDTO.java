// LINT_TAG 98BE2BD59DA4434CF0563AAEFEB7CEA82F2D7AA64D11EDA3B087197D5D7A0998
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
