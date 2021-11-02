// LINT_TAG 19A7FE2A5E3F61C14F240C68599036F2F606B689DDCF86A91139E9E60A87B2EE
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypePotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

public class RskTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private RskType rskType;
    private List<RskApprovals> rskApprovalsList;
    private List<RskTypeCaTypeRel> rskTypeCaTypeRelList;
    private List<RskTypeRptTypeRel> rskTypeRptTypeRelList;
    private List<RskTypePotAreaOfImpact> rskTypePotAreaOfImpactList;
    private String commentsMtsnText;

    public RskType getRskType() {
        return rskType;
    }

    public void setRskType(RskType rskType) {
        this.rskType = rskType;
    }

    public List<RskApprovals> getRskApprovalsList() {
        return rskApprovalsList;
    }

    public void setRskApprovalsList(List<RskApprovals> rskApprovalsList) {
        this.rskApprovalsList = rskApprovalsList;
    }

    public List<RskTypeCaTypeRel> getRskTypeCaTypeRelList() {
        return rskTypeCaTypeRelList;
    }

    public void setRskTypeCaTypeRelList(List<RskTypeCaTypeRel> rskTypeCaTypeRelList) {
        this.rskTypeCaTypeRelList = rskTypeCaTypeRelList;
    }

    public List<RskTypeRptTypeRel> getRskTypeRptTypeRelList() {
        return rskTypeRptTypeRelList;
    }

    public void setRskTypeRptTypeRelList(List<RskTypeRptTypeRel> rskTypeRptTypeRelList) {
        this.rskTypeRptTypeRelList = rskTypeRptTypeRelList;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }

    public List<RskTypePotAreaOfImpact> getRskTypePotAreaOfImpactList() {
        return rskTypePotAreaOfImpactList;
    }

    public void setRskTypePotAreaOfImpactList(List<RskTypePotAreaOfImpact> rskTypePotAreaOfImpactList) {
        this.rskTypePotAreaOfImpactList = rskTypePotAreaOfImpactList;
    }
}
